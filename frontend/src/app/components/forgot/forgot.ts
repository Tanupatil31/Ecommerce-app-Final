import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  imports:[CommonModule,FormsModule],
  selector: 'app-forgot',
  templateUrl: './forgot.html',
  styleUrl: './forgot.css'
})
export class Forgot {

  email = '';
  code = '';
  newPassword = '';
  timeLeft = 120; // 2 minutes = 120 seconds
timerInterval: any;

  step = 1; 

  constructor(private auth: Auth, private cd: ChangeDetectorRef) {}

 requestCode() {
  this.auth.forgot(this.email).subscribe((res: any) => {
    alert("Your reset code is: " + res.code);

    this.step = 2;

    this.startTimer(); 

    this.cd.detectChanges();
  });
}

startTimer() {

  // clear old timer if exists
  if (this.timerInterval) {
    clearInterval(this.timerInterval);
  }

  this.timeLeft = 120;

  this.timerInterval = setInterval(() => {
    if (this.timeLeft > 0) {
      this.timeLeft--;
       this.cd.detectChanges();
    } else {
      clearInterval(this.timerInterval);

      alert(" Code expired. Please request again.");

      this.step = 1; 
      this.cd.detectChanges();
    }
  }, 1000);
}

  verify() {
    this.auth.verifyCode(this.email, this.code).subscribe({
      next: () => {
        alert("Code verified");
        clearInterval(this.timerInterval);
        this.step = 3;
         this.cd.detectChanges();
      },
      error: () => alert("Invalid or expired code")
    });
  }

  reset() {
    this.auth.resetPassword(this.email, this.code, this.newPassword)
      .subscribe(() => {
        alert("Password changed successfully");
        clearInterval(this.timerInterval);
        this.step = 1;
         this.cd.detectChanges();
      });
  }

  getMinutes() {
  return Math.floor(this.timeLeft / 60);
}

getSeconds() {
  return this.timeLeft % 60;
}
}