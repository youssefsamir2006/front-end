import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SellCarService {
  private apiUrl = 'http://localhost:5000/api/sell-car';

  constructor(private http: HttpClient) { }

  submitForm(formData: FormData): Observable<any> {
    const userDataString = localStorage.getItem('userData');
    if (!userDataString) {
      throw new Error('User data not found in local storage');
    }
    const userData = JSON.parse(userDataString);
    const token = userData.token;

    return this.http.post<any>(this.apiUrl, formData, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
}
