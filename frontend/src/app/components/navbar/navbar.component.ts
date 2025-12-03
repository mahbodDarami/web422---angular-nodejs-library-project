import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top py-3">
      <div class="container">
        <a class="navbar-brand fs-3" routerLink="/">
          <span class="text-primary">FUTURE</span> <span class="text-white">LIBRARY</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto gap-3">
            <li class="nav-item"><a class="nav-link fs-5" routerLink="/">Home</a></li>
            <li class="nav-item"><a class="nav-link fs-5" routerLink="/books">Books</a></li>
            <li class="nav-item" *ngIf="isLoggedIn()"><a class="nav-link fs-5" routerLink="/dashboard">My Dashboard</a></li>
            <li class="nav-item" *ngIf="!isLoggedIn()"><a class="nav-link fs-5 btn btn-outline-primary px-4" routerLink="/login">Login</a></li>
            <li class="nav-item" *ngIf="isLoggedIn()"><a class="nav-link fs-5 btn btn-outline-danger px-4" (click)="logout()" style="cursor: pointer;">Logout</a></li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: rgba(5, 5, 8, 0.9);
      backdrop-filter: blur(15px);
      border-bottom: 1px solid rgba(176, 38, 255, 0.1);
      transition: all 0.3s;
    }
    .navbar-brand {
      font-weight: 800;
      letter-spacing: 1px;
      text-shadow: 0 0 15px rgba(176, 38, 255, 0.5);
    }
    .nav-link {
      transition: color 0.3s, text-shadow 0.3s;
      &:hover { color: #00f0ff !important; text-shadow: 0 0 8px #00f0ff; }
    }
    .btn-outline-primary {
      border-color: #b026ff; color: white;
      &:hover { background: #b026ff; box-shadow: 0 0 15px #b026ff; border-color: #b026ff; }
    }
    .btn-outline-danger {
      border-color: #ff0055; color: white;
      &:hover { background: #ff0055; box-shadow: 0 0 15px #ff0055; border-color: #ff0055; }
    }
  `]
})
export class NavbarComponent {
  constructor(private router: Router) { }

  isLoggedIn() {
    return !!localStorage.getItem('access_token');
  }

  logout() {
    localStorage.removeItem('access_token');
    this.router.navigate(['/login']);
  }
}
