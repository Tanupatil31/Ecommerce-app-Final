import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Order {

  constructor(private http: HttpClient) {}

  checkout(paymentMethod: string) {
    return this.http.post(
      'http://localhost:3000/orders/checkout',
      { paymentMethod },
      { withCredentials: true }
    );
  }

  getOrders() {
    return this.http.get('http://localhost:3000/orders', {
      withCredentials: true
    });
  }

  getOrderById(id: number) {
  return this.http.get(`http://localhost:3000/admin/orders/${id}`, {
    withCredentials: true
  });
}
}