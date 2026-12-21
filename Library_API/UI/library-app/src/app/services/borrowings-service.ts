import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BorrowData } from '../interfaces/borrow-data';
import { BorrowingResponce } from '../interfaces/borrowing-responce';
import { BorrowingsResponce } from '../interfaces/borrowings-responce';


@Injectable({
  providedIn: 'root',
})
export class BorrowingsService {
  private apiUrl = "https://localhost:7103/api/Borrowings";

  constructor(private http: HttpClient) { }
  getborrowingById(id: string): Observable<BorrowData> {
    return this.http.get<BorrowingResponce>(`${this.apiUrl}/${id}`)
      .pipe(map(res => res["borrowing"]));
  }
  getAllBorrowings(): Observable<BorrowData[]> {
    return this.http.get<BorrowingsResponce>(this.apiUrl)
      .pipe(map(res => res["borrowings"]));
  }
  getborrowingByUser(userId: string): Observable<BorrowData[]> {
    return this.http.get<BorrowingsResponce>(`${this.apiUrl}/user`,
      { params: { userId } }
    ).pipe(
      map(res => res["borrowings"])
    );
  }
  getborrowingByBook(bookId: string): Observable<BorrowData[]> {
    return this.http.get<BorrowingsResponce>(`${this.apiUrl}/book`,
      { params: { bookId } }
    ).pipe(
      map(res => res["borrowings"])
    );
  }
  deleteBorrowing(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }


}
