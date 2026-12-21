import { Component, OnInit, signal, computed } from '@angular/core';
import { UserService } from '../../services/user-service';
import { BookData } from '../../interfaces/book-data';
import { RouterLink } from '@angular/router';
import { FilterService } from '../../services/filter-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserData } from '../../interfaces/user-data';
import { BorrowData } from '../../interfaces/borrow-data';
import { BookCopiesService } from '../../services/book-copies-service';
import { BorrowingsService } from '../../services/borrowings-service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule } from '@angular/material/autocomplete';

@Component({
  selector: 'app-borrowings-manage',
  imports: [ MatFormFieldModule,
       MatAutocompleteModule, RouterLink],
  templateUrl: './borrowings-manage.html',
  styleUrl: './borrowings-manage.css',
})
export class BorrowingsManage implements OnInit {
  usersList = signal<UserData[]>([]);
  bookList = signal<BookData[]>([]);
  borrowingsList = signal<BorrowData[]>([]);

  public filteredUsersList = computed(() => this.usersList()
    .filter(user => user.userName.toLowerCase()
      .includes(this.filterService.debouncedFilterUsers().toLowerCase())));

  public filteredBooksList = computed(() => this.bookList()
    .filter(book => book.title.toLowerCase()
      .includes(this.filterService.debouncedFilterBook().toLowerCase())));

  public filteredBorrowingsList = computed(() => {
    const userFilter = this.filterService.debouncedFilterUsers().toLowerCase();
    const bookFilter = this.filterService.debouncedFilterBook().toLowerCase();

    return this.borrowingsList().filter(borrowing =>
      borrowing.userName.toLowerCase().includes(userFilter) &&
      borrowing.bookTitle.toLowerCase().includes(bookFilter)
    );
  });
  constructor(private userService: UserService,
    private bookCopiesService: BookCopiesService,
    private borrowingsService: BorrowingsService,
    public filterService: FilterService,
    private snackBar: MatSnackBar) {
  }

  ngOnInit(): void {
    this.userService.getAllUsers().subscribe(data => {
      this.usersList.set(data);
    });

    this.bookCopiesService.getAllBooks().subscribe((data) => {
      this.bookList.set(data);
    });

    this.borrowingsService.getAllBorrowings().subscribe(data => {
      this.borrowingsList.set(data);
    });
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

}
