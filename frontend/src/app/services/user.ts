// services/user.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class User {

  private API = "http://localhost:3000/user";

  constructor(private http: HttpClient) {}

  updateProfile(data: any) {
    return this.http.put(`${this.API}/profile`, data, {
      withCredentials: true
    });
  }

  changePassword(data: any) {
    return this.http.put(`${this.API}/change-password`, data, {
      withCredentials: true
    });
  }

  getProfile() {
  return this.http.get(`${this.API}/getprofile`, {
    withCredentials: true
  });
}
}