import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './auth.service'; // We can reuse the User interface
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient, private authService: AuthService) { }

  private getAuthHeaders() {
    const userDataString = localStorage.getItem('userData');
    if (!userDataString) {
      // This case should ideally be handled by route guards,
      // but as a fallback, we can throw an error or return empty headers.
      throw new Error('User data not found in local storage');
    }
    const token = JSON.parse(userDataString).token;
    return {
      'Authorization': `Bearer ${token}`
    };
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  updateUserRole(userId: string, role: 'user' | 'admin'): Observable<any> {
    const url = `${this.apiUrl}/${userId}/role`;
    return this.http.put(url, { role }, { headers: this.getAuthHeaders() });
  }
}
