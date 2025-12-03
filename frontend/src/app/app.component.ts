import { Component } from '@angular/core';
import { SessionService } from './services/session.service';

@Component({
    selector: 'app-root',
    template: `
    <app-toast></app-toast>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
    constructor(private sessionService: SessionService) { }
}
