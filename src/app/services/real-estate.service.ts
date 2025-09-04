import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RealEstate } from '../models/realEstate.model';

@Injectable({
  providedIn: 'root'
})
export class RealEstateService {
  private apiUrl = 'http://localhost:5000/api/real-estate';

  constructor(private http: HttpClient) { }

  getProperties(filter?: { minPrice?: number; maxPrice?: number }): Observable<RealEstate[]> {
    let params = new HttpParams();
    if (filter) {
      if (filter.minPrice != null) {
        params = params.append('minPrice', filter.minPrice.toString());
      }
      if (filter.maxPrice != null) {
        params = params.append('maxPrice', filter.maxPrice.toString());
      }
    }
    return this.http.get<RealEstate[]>(this.apiUrl, { params });
  }
}
