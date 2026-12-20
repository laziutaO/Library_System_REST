import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { UserService } from '../../services/user-service';
import { BookData } from '../../interfaces/book-data';
import { Router, RouterLink } from '@angular/router';
import { FilterService } from '../../services/filter-service';
import { LibraryData } from '../../interfaces/library-data';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserData } from '../../interfaces/user-data';
import { BorrowData} from '../../interfaces/borrow-data';
import { BookCopiesService } from '../../services/book-copies-service';
import { BorrowingsService } from '../../services/borrowings-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-borrowings-manage',
  imports: [ MatFormFieldModule,
       MatAutocompleteModule, RouterLink],
  templateUrl: './borrowings-manage.html',
  styleUrl: './borrowings-manage.css',
})
export class BorrowingsManage {
  usersList = signal<UserData[]>([]);
  bookList = signal<BookData[]>([]);
  borrowingsList = signal<BorrowData[]>([]);

  user = new FormControl('')
  book = new FormControl('')

  public filteredUsersList = computed(() => this.usersList()
    .filter(user => user.userName.toLowerCase()
      .includes(this.filterService.debouncedFilterUsers().toLowerCase())));

  public filteredBooksList = computed(() => this.bookList()
    .filter(book => book.title.toLowerCase()
      .includes(this.filterService.debouncedFilterBooks().toLowerCase())));

  public filteredBorrowingsList = computed(()=> this.borrowingsList()
    .filter(borrowing => borrowing.bookTitle.toLowerCase()
    .includes(this.filterService.debouncedFilterBorrowing().toLowerCase())));
  constructor(private userService: UserService,
    private bookCopiesService: BookCopiesService,
    private borrowingsService: BorrowingsService,
    public filterService: FilterService,
    private snackBar: MatSnackBar) {
  }

  ngOnInit(): void {
    this.userService.getAllUsers().subscribe((data) => {
      this.usersList.set([...this.usersList(), ...data]);
    })
  }

  deleteBorrowing(borrowingId: string): void {
    this.borrowingsService.deleteBorrowing(borrowingId).subscribe(() => {
      this.borrowingsList.set(this.borrowingsList().filter(borrowing => borrowing.id !== borrowingId));
      this.snackBar.open('Borrowing deleted successfully!', 'Close',
        {
          duration: 3000,
          horizontalPosition: 'right'
        })
    });
  }

  selectUser(event: MatAutocompleteSelectedEvent) {
    this.user.setValue(event.option.value);
  }
  selectBook(event: MatAutocompleteSelectedEvent) {
    this.book.setValue(event.option.value);
  }

  searchByUser(): void {
    const currentUser = this.user.value;

    if (!currentUser) {
      this.borrowingsList.set([]);
      return;
    }

    this.borrowingsService.getborrowingByUser(currentUser).subscribe((data) => {
      const borrowings = Array.isArray(data) ? data : [data];
      this.borrowingsList.set([...this.borrowingsList(), ...borrowings]);
    });
  }

  searchByBook(): void {
    const currentBook = this.book.value;

    if (!currentBook) {
      this.borrowingsList.set([]);
      return;
    }

    this.borrowingsService.getborrowingByBook(currentBook).subscribe((data) => {
      const borrowings = Array.isArray(data) ? data : [data];
      this.borrowingsList.set([...this.borrowingsList(), ...borrowings]);
    });
  }
}