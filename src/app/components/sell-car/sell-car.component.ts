import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SellCarService } from '../../services/sell-car.service';

@Component({
  selector: 'app-sell-car',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './sell-car.component.html',
  styleUrls: ['./sell-car.component.css']
})
export class SellCarComponent implements OnInit {
  sellCarForm!: FormGroup;
  selectedFile: File | null = null;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private sellCarService: SellCarService
  ) { }

  ngOnInit(): void {
    this.sellCarForm = this.fb.group({
      name: ['', Validators.required],
      number: ['', Validators.required],
      make: ['', Validators.required],
      carModel: ['', Validators.required],
      productionYear: ['', [Validators.required, Validators.pattern(/^(19|20)\d{2}$/)]],
      price: ['', [Validators.required, Validators.min(1)]],
      description: ['', Validators.required],
      carPicture: [null, Validators.required]
    });
  }

  onFileChange(event: Event): void {
    const element = event.currentTarget as HTMLInputElement;
    let fileList: FileList | null = element.files;
    if (fileList && fileList.length > 0) {
      this.selectedFile = fileList[0];
      this.sellCarForm.patchValue({
        carPicture: this.selectedFile
      });
    }
  }

  onSubmit(): void {
    this.successMessage = null;
    this.errorMessage = null;

    if (this.sellCarForm.invalid || !this.selectedFile) {
      this.errorMessage = 'Please fill out all fields and upload a picture.';
      return;
    }

    const formData = new FormData();
    Object.keys(this.sellCarForm.value).forEach(key => {
      if (key !== 'carPicture') {
        formData.append(key, this.sellCarForm.value[key]);
      }
    });
    formData.append('carPicture', this.selectedFile, this.selectedFile.name);

    this.sellCarService.submitForm(formData).subscribe({
      next: (newCar) => {
        // Redirect to the cars page to see the new listing
        this.router.navigate(['/cars']);
      },
      error: (err) => {
        this.errorMessage = err.error.msg || 'An error occurred while submitting the form.';
      }
    });
  }
}
