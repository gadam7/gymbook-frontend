import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn:  'root'
})
export class BookingService {

  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/bookings';

  createBooking(gymClassId: number): Observable<any> {
    return this.http.post(this.baseUrl, { classId: gymClassId });
  }

  getUserBookings(): Observable<any> {
    return this.http.get(`${this.baseUrl}/user`);
  }

  cancelBooking(bookingId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${bookingId}`);
  }

  getAllBookings(): Observable<any> {
    return this.http.get(this.baseUrl);
  }
}
