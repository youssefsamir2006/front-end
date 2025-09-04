import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CarService } from '../../services/car.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-car',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-car.component.html',
  styleUrls: ['./edit-car.component.css']
})
export class EditCarComponent implements OnInit {
  carForm: FormGroup;
  carId: string = '';
  selectedFile: File | null = null;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private carService: CarService,
    private router: Router
  ) {
    this.carForm = this.fb.group({
      make: ['', Validators.required],
      model: ['', Validators.required],
      year: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
      price: ['', [Validators.required, Validators.min(0)]],
      description: ['', Validators.required],
      carPicture: [null]
    });
  }

  ngOnInit(): void {
    this.carId = this.route.snapshot.paramMap.get('id') || '';
    if (this.carId) {
      this.loadCarDetails();
    }
  }

  loadCarDetails(): void {
    this.carService.getCarById(this.carId).subscribe({
      next: (car) => {
        this.carForm.patchValue({
          make: car.make,
          model: car.model,
          year: car.year,
          price: car.price,
          description: car.description
        });
      },
      error: (err) => {
        this.errorMessage = 'Failed to load car details.';
        console.error(err);
      }
    });
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  onSubmit(): void {
    if (this.carForm.invalid) {
      return;
    }
    this.loading = true;

    const formData = new FormData();
    formData.append('make', this.carForm.get('make')?.value);
    formData.append('model', this.carForm.get('model')?.value);
    formData.append('year', this.carForm.get('year')?.value);
    formData.append('price', this.carForm.get('price')?.value);
    formData.append('description', this.carForm.get('description')?.value);
    if (this.selectedFile) {
      formData.append('carPicture', this.selectedFile);
    }

    this.carService.updateCar(this.carId, formData).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/my-cars']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = 'Failed to update car.';
        console.error(err);
      }
    });
  }
}
