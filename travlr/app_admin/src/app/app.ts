import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Authentication } from './services/authentication';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly title = signal('app-admin');

  constructor(
    public authentication: Authentication,
    private router: Router
  ) {}

  logout(): void {
    this.authentication.logout();
    this.router.navigate(['/login']);
  }
}
