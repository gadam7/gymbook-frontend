import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GymClassService {

  private baseUrl = 'http://localhost:8080/api/classes';

  constructor(private http: HttpClient) { }

  // Get all gym classes
  getAllClasses(): Observable<any> {
    return this.http.get(this.baseUrl);
  }
}
