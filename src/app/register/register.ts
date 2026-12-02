
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  http = inject(HttpClient);
  router = inject(Router);

  user = {
    name: '',
    email: '',
    password: ''
  };

  confirmPassword = '';

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  // Change this URL to your CooksPedia backend endpoint
  apiUrl = 'http://localhost:5000/api/auth/register';

  signup() {

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.user.name || !this.user.email || !this.user.password) {
      this.errorMessage = 'Please fill all the fields.';
      return;
    }

    if (this.user.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.isLoading = true;

    this.http.post(this.apiUrl, this.user).subscribe({

      next: (response: any) => {

        this.isLoading = false;

        this.successMessage = response.message || 'Registration successful!';

        setTimeout(() => {
          this.router.navigate(['/signin']);
        }, 1500);

      },

      error: (error) => {

        this.isLoading = false;

        this.errorMessage =
          error.error?.message || 'Registration failed. Please try again.';

        console.log(error);

      }

    });

  }

}
