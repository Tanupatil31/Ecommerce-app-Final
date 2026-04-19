import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../../services/user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {

  name = '';
  email = '';
  errors: any = {};

  currentPassword = '';
  newPassword = '';

  constructor(private userService: User,private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProfile();
  }

   loadProfile() {
    this.userService.getProfile().subscribe({
      next: (res: any) => {
        console.log("PROFILE DATA:", res);

        this.name = res.name;
        this.email = res.email;

        this.cd.detectChanges(); 
      },
      error: () => {
        alert("Failed to load profile");
      }
    });
  }

  updateProfile() {
    this.validateField('name');
    this.validateField('email');

    if (this.errors.name || this.errors.email) return;

    this.userService.updateProfile({
      name: this.name.trim(),
      email: this.email.trim()
    }).subscribe({
      next: () => alert("Profile updated successfully"),
      error: (err) => alert(err.error.message || "Update failed")
    });
  }

  changePassword() {
    this.validateField('currentPassword');
    this.validateField('newPassword');

    if (this.errors.currentPassword || this.errors.newPassword) return;

    this.userService.changePassword({
      currentPassword: this.currentPassword,
      newPassword: this.newPassword
    }).subscribe({
      next: () => {
        alert("Password changed successfully");
        this.currentPassword = '';
        this.newPassword = '';
      },
      error: (err) => alert(err.error.message || "Password change failed")
    });
  }

  validateField(field: string) {

    switch (field) {

      case 'name':
        if (!this.name || this.name.trim().length < 3) {
          this.errors.name = "Name must be at least 3 characters";
        } else {
          delete this.errors.name;
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.email || !emailRegex.test(this.email)) {
          this.errors.email = "Enter valid email";
        } else {
          delete this.errors.email;
        }
        break;

      case 'currentPassword':
        if (!this.currentPassword || this.currentPassword.length < 6) {
          this.errors.currentPassword = "Enter valid current password";
        } else {
          delete this.errors.currentPassword;
        }
        break;

      case 'newPassword':
        if (!this.newPassword || this.newPassword.length < 6) {
          this.errors.newPassword = "Password must be at least 6 characters";
        } else {
          delete this.errors.newPassword;
        }
        break;
    }
  }
}