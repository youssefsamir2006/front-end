import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // Use FormsModule for Template-Driven
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  // Model for the form data
  model = {
    email: '',
    password: ''
  };

  error: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(form: NgForm): void {
    this.error = null;
    if (form.invalid) {
      return;
    }

    this.authService.login(this.model).subscribe({
      next: () => this.router.navigate(['/']), // Navigate to home on success
      error: (err) => {
        this.error = err.error.msg || 'Login failed. Please check your credentials.';
        console.error('Login failed', err);
      }
    });
  }
}
