import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-register',
  template: `
    <app-navbar></app-navbar>
    <div class="container d-flex justify-content-center align-items-center vh-100">
      <div class="card glass-card p-4 fade-in-up visible" style="width: 400px;">
        <h2 class="text-center mb-4 text-white">Register</h2>
        <form (ngSubmit)="register()">
          <div class="mb-3">
            <label class="form-label text-white">Username</label>
            <input type="text" class="form-control bg-transparent text-white" [(ngModel)]="username" name="username" required>
          </div>
          <div class="mb-3">
            <label class="form-label text-white">Email</label>
            <input type="email" class="form-control bg-transparent text-white" [(ngModel)]="email" name="email" required>
          </div>
          <div class="mb-3">
            <label class="form-label text-white">Password</label>
            <input type="password" class="form-control bg-transparent text-white" [(ngModel)]="password" name="password" required>
          </div>
          <button type="submit" class="btn btn-primary w-100 glow-button">Register</button>
        </form>
        <div class="mt-3 text-center">
          <a routerLink="/login" class="text-info">Already have an account? Login</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .glass-card {
      background: rgba(26, 26, 36, 0.8);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(176, 38, 255, 0.3);
      box-shadow: 0 0 20px rgba(176, 38, 255, 0.2);
    }
    .form-control {
      border: 1px solid rgba(255, 255, 255, 0.2);
      &:focus {
        background: rgba(255, 255, 255, 0.1);
        border-color: #00f0ff;
        box-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
        color: white;
      }
    }
    .glow-button {
      transition: all 0.3s;
      &:hover {
        box-shadow: 0 0 20px #b026ff;
        transform: translateY(-2px);
      }
    }
  `]
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';

  constructor(private http: HttpClient, private router: Router, private toast: ToastService) { }

  register() {
    this.http.post('/api/auth/register', { username: this.username, email: this.email, password: this.password })
      .subscribe({
        next: () => {
          this.toast.show('Registration successful! Please login.', 'success');
          this.router.navigate(['/login']);
        },
        error: (err) => this.toast.show(err.error.message || 'Registration failed', 'error')
      });
  }
}
