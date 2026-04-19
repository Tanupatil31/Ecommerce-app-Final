import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule,RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}
login() {

  // SANITIZE
  const cleanEmail = this.email.trim().toLowerCase().replace(/[<>]/g, '');
  const cleanPassword = this.password.trim();

  //  VALIDATION
  if (!cleanEmail) {
    alert("Email is required");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    alert("Invalid email format");
    return;
  }

  if (!cleanPassword || cleanPassword.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  // ORIGINAL LOGIC (UNCHANGED)
  this.auth.login(cleanEmail, cleanPassword).subscribe({
    next: (res: any) => {

      localStorage.setItem('loggedIn', 'true');
      localStorage.setItem('role', res.role);

      alert("Login successful");

      if (res.role === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/']);
      }
    },

    error: (err) => {
      console.log(err);

      if (err.status === 400) {
        alert(err.error.message || "Invalid email or password");
      } else if (err.status === 403) {
        alert("Account is locked");
      } else {
        alert("Something went wrong. Try again.");
      }
    }
  });
}
logout() {
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('role'); 
}
}