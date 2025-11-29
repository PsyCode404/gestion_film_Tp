import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styles: [`
    .container {
      margin-top: 5rem;
    }
    .col-md-4 {
      margin: 0 auto;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    .btn {
      width: 100%;
    }
  `]
})
export class LoginComponent {
  user = new User();
  erreur = 0;

  constructor(private authService: AuthService, private router: Router) {}

  onLoggedin() {
    let isValidUser = this.authService.SignIn(this.user);
    if (isValidUser) {
      this.router.navigate(['/films']);
    } else {
      this.erreur = 1;
    }
  }
}
