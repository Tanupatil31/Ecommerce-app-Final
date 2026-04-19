import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Product {

  constructor(private http: HttpClient) {}

 getProducts(page: number = 1) {
  return this.http.get(`http://localhost:3000/products?page=${page}`,{withCredentials:true});
}

  search(keyword: string, min: any, max: any, type: any, category: any, sub: any) {
  return this.http.get(
    `http://localhost:3000/products/search?keyword=${keyword}&minPrice=${min}&maxPrice=${max}&typeId=${type}&categoryId=${category}&subCategoryId=${sub}`
  );
}

  
  getById(id: number) {
    return this.http.get(`http://localhost:3000/products/${id}`);
  }
}