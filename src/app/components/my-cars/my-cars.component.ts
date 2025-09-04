import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Car } from '../../models/car.model';
import { CarService } from '../../services/car.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-my-cars',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-cars.component.html',
  styleUrls: ['./my-cars.component.css']
})
export class MyCarsComponent implements OnInit {
  myCars: Car[] = [];

  constructor(private carService: CarService) { }

  ngOnInit(): void {
    this.loadMyCars();
  }

  loadMyCars(): void {
    this.carService.getMyCars().subscribe({
      next: (cars) => {
        this.myCars = cars;
      },
      error: (err) => console.error('Error fetching my cars:', err)
    });
  }

  deleteCar(carId: string): void {
    this.carService.deleteCar(carId).subscribe({
      next: () => {
        this.myCars = this.myCars.filter(car => car._id !== carId);
      },
      error: (err) => console.error('Error deleting car:', err)
    });
  }

  editCar(carId: string): void {
    // Navigate to the edit car page with the car ID
    // Assuming you have a route like /edit-car/:id
    window.location.href = `/edit-car/${carId}`;
  }
}
