import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Car } from '../models/car.model';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private apiUrl = 'http://localhost:5000/api/cars';

  constructor(private http: HttpClient) { }

  getCars(filter?: { minPrice?: number; maxPrice?: number }): Observable<Car[]> {
    let params = new HttpParams();
    if (filter) {
      if (filter.minPrice != null) {
        params = params.append('minPrice', filter.minPrice.toString());
      }
      if (filter.maxPrice != null) {
        params = params.append('maxPrice', filter.maxPrice.toString());
      }
    }
    return this.http.get<Car[]>(this.apiUrl, { params });
  }

  deleteCar(id: string): Observable<any> {
    const userDataString = localStorage.getItem('userData');
    if (!userDataString) {
      throw new Error('User data not found in local storage');
    }
    const userData = JSON.parse(userDataString);
    const token = userData.token;

    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }

  getMyCars(): Observable<Car[]> {
    const userDataString = localStorage.getItem('userData');
    if (!userDataString) {
      throw new Error('User data not found in local storage');
    }
    const userData = JSON.parse(userDataString);
    const token = userData.token;

    return this.http.get<Car[]>(`${this.apiUrl}/my-cars`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }

  getCarById(carId: string): Observable<Car> {
    const userDataString = localStorage.getItem('userData');
    if (!userDataString) {
      throw new Error('User data not found in local storage');
    }
    const userData = JSON.parse(userDataString);
    const token = userData.token;

    return this.http.get<Car>(`${this.apiUrl}/${carId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }

  updateCar(carId: string, formData: FormData): Observable<Car> {
    const userDataString = localStorage.getItem('userData');
    if (!userDataString) {
      throw new Error('User data not found in local storage');
    }
    const userData = JSON.parse(userDataString);
    const token = userData.token;

    return this.http.put<Car>(`${this.apiUrl}/${carId}`, formData, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
}
