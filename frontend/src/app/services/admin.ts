import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Admin {

  API = "http://localhost:3000/admin";

  constructor(private http: HttpClient) {}
  

  getUsers() {
    return this.http.get('http://localhost:3000/admin/users', { withCredentials: true });
  }

  lockUser(id: number) {
    return this.http.put(`http://localhost:3000/admin/lock/${id}`, {}, { withCredentials: true });
  }

  unlockUser(id: number) {
    return this.http.put(`http://localhost:3000/admin/unlock/${id}`, {}, { withCredentials: true });
  }

  getOrders() {
    return this.http.get('http://localhost:3000/admin/orders', { withCredentials: true });
  }

  getOrderById(id: number) {
    return this.http.get(`http://localhost:3000/admin/orders/${id}`, { withCredentials: true });
  }

  getProducts() {
  return this.http.get('http://localhost:3000/admin/products',{ withCredentials: true });
}

addProduct(data: FormData) {
  return this.http.post('http://localhost:3000/products', data, {
    withCredentials: true
  });
}

deleteProduct(id: number) {
  return this.http.delete(`http://localhost:3000/products/${id}`, {
    withCredentials: true
  });
}
updateProduct(id: number, data: FormData) {
  return this.http.put(`http://localhost:3000/products/${id}`, data, {
    withCredentials: true
  });
}

// TYPE
  addType(name: string) {
    return this.http.post(`${this.API}/type`, { name }, { withCredentials: true });
  }

  getTypes() {
    return this.http.get(`${this.API}/type`);
  }

  // CATEGORY
  addCategory(name: string, typeId: number) {
    return this.http.post(`${this.API}/category`,
      { name, typeId },
      { withCredentials: true }
    );
  }

  getCategories() {
    return this.http.get(`${this.API}/category`);
  }

  // SUBCATEGORY
  addSubCategory(name: string, categoryId: number) {
    return this.http.post(`${this.API}/subcategory`,
      { name, categoryId },
      { withCredentials: true }
    );
  }

  getSubCategories() {
    return this.http.get(`${this.API}/subcategory`);
  }

}