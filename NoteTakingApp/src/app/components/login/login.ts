import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
})
export class LoginComponent {
  auth = inject(AuthService);
  router = inject(Router);

  user = { username: '', password: '' };
  error = '';

  onSubmit() {
    this.auth.login(this.user).subscribe({
      next: () => {
        // Step 2: Immediately verify the token at the backend before allowing dashboard access
        this.auth.validateToken().subscribe({
          next: () => this.router.navigate(['/dashboard']),
          error: (err) => {
            console.error('Token verification failed', err);
            this.auth.logout();
            this.error = 'Verification failed at backend. Please try again.';
          }
        });
      },
      error: (err) => this.error = 'Invalid credentials'
    });
  }
}
