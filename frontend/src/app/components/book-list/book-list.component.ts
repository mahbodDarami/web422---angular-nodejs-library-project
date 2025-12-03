import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-book-list',
  template: `
    <app-navbar></app-navbar>
    <div class="container mt-5 pt-5 min-vh-100">
      <h2 class="text-center mb-5 text-white fade-in-up visible" style="text-shadow: 0 0 10px #b026ff;">Library Collection</h2>
      <div class="row">
        <div class="col-6 col-md-4 col-lg-2 mb-4 fade-in-up visible" *ngFor="let book of books; let i = index" [style.animation-delay]="i * 0.05 + 's'">
          <div class="card h-100 book-card">
            <div class="card-img-wrapper">
              <img [src]="book.coverImage" class="card-img-top" alt="Book Cover">
              <div class="book-overlay">
                <p class="small text-white">{{ book.description | slice:0:100 }}...</p>
                <span class="badge bg-info text-dark">Category: {{ book.category }}</span>
              </div>
            </div>
            <div class="card-body d-flex flex-column p-2">
              <h6 class="card-title text-white text-truncate" [title]="book.title">{{ book.title }}</h6>
              <p class="card-text text-muted small mb-1">{{ book.author }}</p>
              <div class="mt-auto">
                <button *ngIf="book.available" (click)="borrow(book._id)" class="btn btn-sm btn-primary w-100 glow-button">Borrow</button>
                <button *ngIf="!book.available" disabled class="btn btn-sm btn-secondary w-100">Borrowed</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <app-footer></app-footer>
  `,
  styles: [`
    .book-card {
      background: rgba(26, 26, 36, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.1);
      transition: transform 0.3s, box-shadow 0.3s;
      overflow: hidden;
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px rgba(176, 38, 255, 0.3);
        border-color: #b026ff;
        .book-overlay { opacity: 1; }
      }
    }
    .card-img-wrapper {
      height: 150px;
      overflow: hidden;
      border-top-left-radius: 15px;
      border-top-right-radius: 15px;
      position: relative;
    }
    .card-img-top { width: 100%; height: 100%; object-fit: cover; }
    .book-overlay {
      position: absolute; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      padding: 10px; text-align: center;
      opacity: 0; transition: opacity 0.3s;
    }
    .glow-button { transition: box-shadow 0.3s; &:hover { box-shadow: 0 0 10px #b026ff; } }
    .min-vh-100 { min-height: 100vh; }
  `]
})
export class BookListComponent implements OnInit {
  books: any[] = [];
  userId: string = '';

  constructor(private http: HttpClient, private jwtHelper: JwtHelperService, private toast: ToastService) {
    const token = localStorage.getItem('access_token');
    if (token) {
      const decoded = this.jwtHelper.decodeToken(token);
      this.userId = decoded.id;
    }
  }

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.http.get<any[]>('/api/books').subscribe(data => this.books = data);
  }

  borrow(bookId: string) {
    if (!this.userId) {
      this.toast.show('Please login to borrow books', 'error');
      return;
    }
    this.http.post('/api/borrow', { bookID: bookId, userID: this.userId })
      .subscribe({
        next: () => {
          this.toast.show('Book borrowed successfully! Check your Dashboard to manage it.', 'success');
          this.loadBooks();
        },
        error: (err) => this.toast.show(err.error.message || 'Borrow failed', 'error')
      });
  }
}
