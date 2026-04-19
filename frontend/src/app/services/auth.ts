import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'  
})
export class Auth {

  private API = "http://localhost:3000/auth";

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post(`${this.API}/login`, { email, password }, { withCredentials: true });
  }

  register(name: string, email: string, password: string) {
    return this.http.post(`${this.API}/register`, { name, email, password });
  }
  getMe() {
  return this.http.get('http://localhost:3000/auth/me', {
    withCredentials: true
  });
}

forgot(email: string) {
  return this.http.post('http://localhost:3000/auth/forgot', { email });
}

verifyCode(email: string, code: string) {
  return this.http.post('http://localhost:3000/auth/verify-code', { email, code });
}

resetPassword(email: string, code: string, newPassword: string) {
  return this.http.post('http://localhost:3000/auth/reset-password', {
    email,
    code,
    newPassword
  });
}

logout() {
  return this.http.post(
    'http://localhost:3000/auth/logout',
    {},
    { withCredentials: true } 
  );
}
}