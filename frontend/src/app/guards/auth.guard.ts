import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { ToastService } from '../services/toast.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {
    constructor(private router: Router, private toast: ToastService) { }

    canActivate(): boolean {
        const token = localStorage.getItem('access_token');
        if (token) {
            return true;
        } else {
            this.toast.show('Please login to access this page', 'error');
            this.router.navigate(['/login']);
            return false;
        }
    }
}
