import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { forkJoin } from 'rxjs';
import { GenresService } from '../services/genres-service';
import { GenreData } from '../interfaces/genre-data';
import { BookData } from '../interfaces/book-data';
import { EbooksService } from '../services/ebooks-service';
import { BookCopiesService } from '../services/book-copies-service';
import { BookPanel } from '../book-panel/book-panel';
import { FilterService } from '../services/filter-service';

@Component({
  selector: 'app-browse',
  imports: [BookPanel],
  templateUrl: './browse.html',
  styleUrl: './browse.css'
})
export class Browse implements OnInit {
  genreList: GenreData[] = [];
  booksList = signal<BookData[]>([]);
  selectedGenre: string = 'All Books';
  searchedBooks = computed(() => this.booksList());

  constructor(
    private genresService: GenresService,
    private ebooksService: EbooksService,
    private bookcopiesService: BookCopiesService,
    private filterService: FilterService
  ) {
    effect((onCleanup) => {
      const keyword = this.filterService.debouncedFilterText();
      const request = keyword
        ? forkJoin([
          this.ebooksService.getBookByKeyword(keyword),
          this.bookcopiesService.getBookByKeyword(keyword)
        ])
        : forkJoin([
          this.ebooksService.getAllEbooks(),
          this.bookcopiesService.getAllBooks()
        ]);

      const subscription = request.subscribe(([ebooks, bookCopies]) => {
        this.booksList.set([...ebooks, ...bookCopies]);
      });

      onCleanup(() => subscription.unsubscribe());
    });
  }

  ngOnInit(): void {
    this.genresService.getAllGenres().subscribe((data) => {
      this.genreList = data;
    });
  }

  filterBooks(text: string | null): void {
    this.selectedGenre = text || 'All Books';

    const request = text
      ? forkJoin([
        this.ebooksService.getBooksByGenre(text),
        this.bookcopiesService.getBooksByGenre(text)
      ])
      : forkJoin([
        this.ebooksService.getAllEbooks(),
        this.bookcopiesService.getAllBooks()
      ]);

    request.subscribe(([ebooks, bookCopies]) => {
      this.booksList.set([...ebooks, ...bookCopies]);
    });
  }
}
