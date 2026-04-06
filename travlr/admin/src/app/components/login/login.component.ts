import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Admin Login</h2>

    <form (ngSubmit)="onLogin()">
      <div>
        <label>Username:</label>
        <input [(ngModel)]="username" name="username" required>
      </div>

      <div>
        <label>Password:</label>
        <input [(ngModel)]="password" name="password" type="password" required>
      </div>

      <button type="submit">Login</button>
    </form>

    <p *ngIf="errorMessage" style="color:red;">{{ errorMessage }}</p>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    this.authService.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => this.errorMessage = 'Invalid username or password'
    });
  }
}