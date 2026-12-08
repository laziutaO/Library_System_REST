import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { BorrowData } from '../interfaces/borrow-data';
import { BorrowingResponce } from '../interfaces/borrowing-responce';

@Injectable({
  providedIn: 'root',
})
export class BorrowingsService {
  private apiUrl = "https://localhost:7103/api/Borrowing";

  constructor(private http: HttpClient) { }
  getborrowingById(id: string): Observable<BorrowData> {
      return this.http.get<BorrowingResponce>(`${this.apiUrl}/${id}`)
      .pipe(map(res => res["borrowing"]));
    }
    getborrowingByUser(userId: string): Observable<BorrowData> {
      return this.http.get<BorrowingResponce>(`${this.apiUrl}/user?userId=${userId}`)
      .pipe(map(res => res["borrowing"]));
    }
    getborrowingByBook(bookId: string): Observable<BorrowData> {
      return this.http.get<BorrowingResponce>(`${this.apiUrl}/user?bookId=${bookId}`)
      .pipe(map(res => res["borrowing"]));
    }
  deleteBorrowing(id: string): Observable<any> {
      return this.http.delete(`${this.apiUrl}/${id}`);
    }

}
