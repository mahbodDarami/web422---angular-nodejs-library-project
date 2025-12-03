import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ToastService } from './toast.service';

@Injectable({
    providedIn: 'root'
})
export class SessionService {
    private timeoutId: any;
    private readonly TIMEOUT_DURATION = 10 * 60 * 1000; // 10 minutes

    constructor(private router: Router, private toast: ToastService) {
        this.resetTimer();
        this.setupListeners();
    }

    setupListeners() {
        window.addEventListener('mousemove', () => this.resetTimer());
        window.addEventListener('keypress', () => this.resetTimer());
        window.addEventListener('click', () => this.resetTimer());
    }

    resetTimer() {
        if (this.timeoutId) clearTimeout(this.timeoutId);

        if (localStorage.getItem('access_token')) {
            this.timeoutId = setTimeout(() => this.logout(), this.TIMEOUT_DURATION);
        }
    }

    logout() {
        localStorage.removeItem('access_token');
        this.toast.show('Session expired due to inactivity', 'info');
        this.router.navigate(['/login']);
    }
}
