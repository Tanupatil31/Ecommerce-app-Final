import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule,RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  name = '';
  email = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}

  // SANITIZE INPUT
  sanitize(value: string): string {
    return value.trim().replace(/[<>]/g, '');
  }

  register() {

    //  sanitize inputs
    const cleanName = this.sanitize(this.name);
    const cleanEmail = this.sanitize(this.email);
    const cleanPassword = this.sanitize(this.password);

    //  VALIDATION CHECK
    if (!cleanName || cleanName.length < 3) {
      alert("Name must be at least 3 characters");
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

    //  API CALL
    this.auth.register(cleanName, cleanEmail, cleanPassword).subscribe({
      next: () => {
        alert("Registered successfully");
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        alert(err.error.message || "Registration failed");
      }
    });
  }
}