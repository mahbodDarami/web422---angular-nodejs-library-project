import { Component } from '@angular/core';
import { ToastService, Toast } from '../../services/toast.service';

@Component({
    selector: 'app-toast',
    template: `
    <div class="toast-container">
      <div *ngFor="let toast of toastService.toasts$ | async" 
           class="custom-toast" 
           [ngClass]="toast.type">
        <span>{{ toast.message }}</span>
        <button class="btn-close btn-close-white ms-2" (click)="toastService.remove(toast.id)"></button>
      </div>
    </div>
  `
})
export class ToastComponent {
    constructor(public toastService: ToastService) { }
}
