import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { ToastService } from '../../services/toast.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-dashboard',
  template: `
    <app-navbar></app-navbar>
    <div class="container mt-5 pt-5 min-vh-100">
      <h2 class="text-center mb-5 text-white fade-in-up visible" style="text-shadow: 0 0 10px #b026ff;">My Dashboard</h2>
      
      <div class="row fade-in-up visible">
        <div class="col-md-12">
          <div class="card bg-dark text-white border-primary mb-4 glass-card">
            <div class="card-body">
              <h4 class="card-title mb-4 text-white">Borrowed Books</h4>
              
              <!-- Loading State -->
              <div *ngIf="loading" class="text-center py-5">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
                <p class="text-light mt-3">Loading your borrowed books...</p>
              </div>
              
              <!-- Error State -->
              <div *ngIf="error && !loading" class="alert alert-danger" role="alert">
                <h5 class="alert-heading">Error Loading Books</h5>
                <p class="mb-0">{{ errorMessage }}</p>
                <hr>
                <p class="mb-0 small">User ID: {{ userId || 'Not found' }}</p>
                <button class="btn btn-sm btn-outline-light mt-2" (click)="loadTransactions()">Retry</button>
              </div>
              
              <!-- Empty State -->
              <div *ngIf="!loading && !error && transactions.length === 0" class="text-center py-5">
                <p class="text-light fs-5">You haven't borrowed any books yet.</p>
                <a routerLink="/books" class="btn btn-outline-primary mt-2 px-4 py-2">Browse Library</a>
              </div>
              
              <!-- Data Table -->
              <div class="table-responsive" *ngIf="!loading && !error && transactions.length > 0">
                <table class="table table-dark table-hover align-middle">
                  <thead>
                    <tr>
                      <th class="text-white">Title</th>
                      <th class="text-white">Author</th>
                      <th class="text-white">Borrowed Date</th>
                      <th class="text-white">Days Remaining</th>
                      <th class="text-white">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let t of transactions">
                      <td class="text-light">{{ t.bookID?.title || 'Unknown Title' }}</td>
                      <td class="text-light">{{ t.bookID?.author || 'Unknown Author' }}</td>
                      <td class="text-light">{{ t.borrowDate | date }}</td>
                      <td>
                        <div class="progress" style="height: 8px; background-color: rgba(255,255,255,0.1);">
                          <div class="progress-bar" [style.width]="(getDaysRemaining(t.borrowDate) / 90 * 100) + '%'"
                               [class.bg-danger]="getDaysRemaining(t.borrowDate) < 10"
                               [class.bg-warning]="getDaysRemaining(t.borrowDate) >= 10 && getDaysRemaining(t.borrowDate) < 30"
                               [class.bg-success]="getDaysRemaining(t.borrowDate) >= 30"></div>
                        </div>
                        <small class="text-light mt-1 d-block">
                          {{ getDaysRemaining(t.borrowDate) }} days left
                        </small>
                      </td>
                      <td>
                        <button class="btn btn-sm btn-outline-danger" (click)="returnBook(t.bookID?._id)" [disabled]="returning">
                          {{ returning ? 'Returning...' : 'Return' }}
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <app-footer></app-footer>
  `,
  styles: [`
    .glass-card {
      background: rgba(26, 26, 36, 0.9);
      border: 1px solid rgba(176, 38, 255, 0.3);
      box-shadow: 0 0 20px rgba(176, 38, 255, 0.1);
    }
    .table-dark { 
      background-color: transparent; 
      --bs-table-bg: transparent; 
      --bs-table-color: #e0e0e0;
    }
    td, th { 
      border-color: rgba(255, 255, 255, 0.1); 
    }
    .min-vh-100 { min-height: 100vh; }
    .text-light {
      color: #e0e0e0 !important;
    }
  `]
})
export class UserDashboardComponent implements OnInit {
  transactions: any[] = [];
  userId: string = '';
  loading = false;
  error = false;
  errorMessage = '';
  returning = false;

  constructor(
    private http: HttpClient,
    private jwtHelper: JwtHelperService,
    private toast: ToastService,
    private router: Router
  ) {
    const token = localStorage.getItem('access_token');
    if (token) {
      try {
        const decoded = this.jwtHelper.decodeToken(token);
        this.userId = decoded.id;
        console.log('✅ User ID from token:', this.userId);
        console.log('📋 Full decoded token:', decoded);
      } catch (e) {
        console.error('❌ Error decoding token:', e);
        this.toast.show('Invalid session. Please login again.', 'error');
        this.router.navigate(['/login']);
      }
    } else {
      console.error('❌ No access token found');
      this.toast.show('Please login to view dashboard', 'error');
      this.router.navigate(['/login']);
    }
  }

  ngOnInit() {
    if (this.userId) {
      this.loadTransactions();
    }
  }

  loadTransactions() {
    if (!this.userId) {
      this.error = true;
      this.errorMessage = 'User ID not found. Please login again.';
      return;
    }

    this.loading = true;
    this.error = false;
    console.log(`🔄 Fetching transactions for user: ${this.userId}`);
    console.log(`📡 API URL: /api/user/${this.userId}`);

    this.http.get<any[]>(`/api/user/${this.userId}`).subscribe({
      next: (data) => {
        console.log('✅ Transactions loaded successfully:', data);
        console.log(`📊 Number of transactions: ${data.length}`);
        this.transactions = data;
        this.loading = false;

        if (data.length === 0) {
          this.toast.show('No borrowed books found', 'info');
        }
      },
      error: (err) => {
        console.error('❌ Failed to load transactions:', err);
        console.error('📋 Error details:', {
          status: err.status,
          statusText: err.statusText,
          message: err.message,
          error: err.error
        });

        this.error = true;
        this.loading = false;

        if (err.status === 404) {
          this.errorMessage = 'API endpoint not found. Please check server configuration.';
        } else if (err.status === 401) {
          this.errorMessage = 'Unauthorized. Please login again.';
          setTimeout(() => this.router.navigate(['/login']), 2000);
        } else if (err.status === 0) {
          this.errorMessage = 'Cannot connect to server. Please ensure the backend is running.';
        } else {
          this.errorMessage = err.error?.message || err.message || 'Unknown error occurred';
        }

        this.toast.show('Failed to load transactions', 'error');
      }
    });
  }

  getDaysRemaining(borrowDate: string): number {
    const start = new Date(borrowDate).getTime();
    const now = new Date().getTime();
    const diff = now - start;
    const daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
    return Math.max(0, 90 - daysPassed);
  }

  returnBook(bookId: string) {
    if (!bookId) {
      this.toast.show('Invalid book ID', 'error');
      return;
    }

    this.returning = true;
    console.log(`📤 Returning book: ${bookId}`);

    this.http.post('/api/return', { bookID: bookId, userID: this.userId })
      .subscribe({
        next: () => {
          console.log('✅ Book returned successfully');
          this.toast.show('Book returned successfully!', 'success');
          this.returning = false;
          this.loadTransactions();
        },
        error: (err) => {
          console.error('❌ Return failed:', err);
          this.toast.show(err.error?.message || 'Return failed', 'error');
          this.returning = false;
        }
      });
  }
}
