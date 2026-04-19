import { Component, OnInit } from '@angular/core';
import { Admin } from '../../services/admin';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-manageusers',
  imports: [CommonModule],
  templateUrl: './manageusers.html',
  styleUrl: './manageusers.css',
})
export class Manageusers implements OnInit{
  users: any[] = [];

  constructor(private admin: Admin,private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
  this.admin.getUsers().subscribe((res: any) => {
    console.log("USERS:", res);
    this.users = res; 
    this.cd.detectChanges();
  });
}

  lock(id: number) {
    this.admin.lockUser(id).subscribe(() => this.loadUsers());
    
  }

  unlock(id: number) {
    this.admin.unlockUser(id).subscribe(() => this.loadUsers());
  }


}
