import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Cart {

  constructor(private http: HttpClient) {}

  getCart() {
    return this.http.get('http://localhost:3000/cart', {
      withCredentials: true
    });
  }

  add(productId: number, quantity: number) {
    return this.http.post('http://localhost:3000/cart', 
      { productId, quantity },
      { withCredentials: true }
    );
  }

  remove(id: number) {
    return this.http.delete(`http://localhost:3000/cart/${id}`, {
      withCredentials: true
    });
  }

  update(id: number, quantity: number) {
  return this.http.put(
    `http://localhost:3000/cart/${id}`,
    { quantity },
    { withCredentials: true }
  );
}
}

