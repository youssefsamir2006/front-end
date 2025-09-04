import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Car } from '../../models/car.model';
import { CarService } from '../../services/car.service';
import { PriceFilterComponent } from '../shared/price-filter/price-filter.component';
import { AuthService, User } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cars-list',
  standalone: true,
  imports: [CommonModule, PriceFilterComponent],
  templateUrl: './cars-list.component.html',
  styleUrls: ['./cars-list.component.css']
})
export class CarsListComponent implements OnInit, OnDestroy {
  cars: Car[] = [];
  currentUser: User | null = null;
  private userSubscription!: Subscription;

  constructor(private carService: CarService, private authService: AuthService) { }

  ngOnInit(): void {
    this.loadCars(); // Load initial full list
    this.userSubscription = this.authService.user.subscribe(user => {
      this.currentUser = user;
    });
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }

  loadCars(filter?: { minPrice?: number; maxPrice?: number }): void {
    this.carService.getCars(filter).subscribe(data => {
      this.cars = data;
    });
  }

  onFilterChange(filter: { minPrice?: number; maxPrice?: number }): void {
    this.loadCars(filter);
  }

  deleteCar(carId: string): void {
    this.carService.deleteCar(carId).subscribe({
      next: () => {
        this.cars = this.cars.filter(car => car._id !== carId);
      },
      error: (err) => console.error('Error deleting car:', err)
    });
  }
}
