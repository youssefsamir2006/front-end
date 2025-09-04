import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule], // Use FormsModule for Template-Driven
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  // Model for the form data
  model = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    isAdminSignup: false,
    adminPasscode: ''
  };

  // Property to hold the selected file
  selectedFile: File | null = null;

  // Property for error messages
  error: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onFileSelected(event: Event): void {
    const element = event.currentTarget as HTMLInputElement;
    let fileList: FileList | null = element.files;
    if (fileList) {
      this.selectedFile = fileList[0];
    }
  }

  onSubmit(form: NgForm): void {
    this.error = null;
    if (form.invalid) {
      return;
    }
    if (this.model.password !== this.model.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }
    if (!this.selectedFile) {
      this.error = 'Please select a profile photo.';
      return;
    }

    const formData = new FormData();
    formData.append('name', this.model.name);
    formData.append('email', this.model.email);
    formData.append('password', this.model.password);
    formData.append('photo', this.selectedFile, this.selectedFile.name);

    if (this.model.isAdminSignup) {
      formData.append('adminPasscode', this.model.adminPasscode);
    }

    this.authService.signup(formData).subscribe({
      next: () => this.router.navigate(['/']), // Navigate to home on success
      error: (err) => {
        this.error = err.error.msg || 'An unknown error occurred during signup.';
        console.error('Signup failed', err);
      }
    });
  }
}
