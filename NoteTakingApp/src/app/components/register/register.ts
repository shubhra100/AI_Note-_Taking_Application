import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
})
export class RegisterComponent {
  auth = inject(AuthService);
  router = inject(Router);

  user = { username: '', password: '' };
  error = '';

  onSubmit() {
    this.auth.register(this.user).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => this.error = 'User already exists'
    });
  }
}
