import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Product } from '../../services/product';
import { Cart } from '../../services/cart';
import { Auth } from '../../services/auth'; // ✅ ADD THIS
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { ChangeDetectorRef } from '@angular/core';
import { Admin } from '../../services/admin';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {

  products: any[] = [];
   searchControl = new FormControl('');
  keyword = '';
  minPrice = '';
  maxPrice = '';
  types: any[] = [];
categories: any[] = [];
subcategories: any[] = [];
  page = 1;
total = 0;
limit = 4;
selectedType: any = '';
selectedCategory: any = '';
selectedSubCategory: any = '';

  isLoggedIn = false; 

  constructor(
    private productService: Product,
    private cartService: Cart,
    private auth: Auth,             
    private router: Router,
    private adminService: Admin,
    private cd: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    //  Check session from backend
    this.auth.getMe().subscribe({
      next: () => this.isLoggedIn = true,
      error: () => this.isLoggedIn = false
    });

    this.getProducts();
    this.loadFilters();
     this.searchControl.valueChanges
      .pipe(debounceTime(500)) // wait 500ms after typing
      .subscribe(value => {
        this.searchLive(value);
      });
  }

   searchLive(keyword: any) {

  if (!keyword || keyword.trim() === '') {
    this.getProducts();
    return;
  }
  const hasFilter =
    keyword ||
    this.minPrice ||
    this.maxPrice ||
    this.selectedType ||
    this.selectedCategory ||
    this.selectedSubCategory;

  if (!hasFilter) {
    this.getProducts(); //back to pagination
    return;
  }

  this.page = 1; 

  this.productService.search(
    keyword,
    this.minPrice,
    this.maxPrice,
    this.selectedType,
    this.selectedCategory,
    this.selectedSubCategory
  ).subscribe((res: any) => {
    this.products = res;

    this.total = res.length;

    this.cd.detectChanges();
  });
}
  
  goToCart() {
    if (!this.isLoggedIn) {
      alert("Please login first to view cart");
      return;
    }

    this.router.navigate(['/cart']);
  }

    goToProfile() {
    if (!this.isLoggedIn) {
      alert("Please login first to view pofile");
      return;
    }

    this.router.navigate(['/profile']);
  }
  goToOrders() {
    if (!this.isLoggedIn) {
      alert("Please login first to view orders");
      return;
    }

    this.router.navigate(['/orders']);
  }

  getProducts() {
  this.productService.getProducts(this.page).subscribe((res: any) => {

    console.log("API RESPONSE:", res);

    if (Array.isArray(res)) {
      this.products = res;
      this.total = res.length;
    } else {
      this.products = res.products;
      this.total = res.total;
    }

    this.cd.detectChanges(); 
  });
}
nextPage() {
  if (this.page * this.limit < this.total) {
    this.page++;
    this.getProducts();
  }
}

prevPage() {
  if (this.page > 1) {
    this.page--;
    this.getProducts();
  }
}
 search() {
   const hasFilter =
    this.keyword ||
    this.minPrice ||
    this.maxPrice ||
    this.selectedType ||
    this.selectedCategory ||
    this.selectedSubCategory;

 
  if (!hasFilter) {
    this.getProducts();   
    return;
  }
  this.page = 1; 

  this.productService.search(
    this.keyword,
    this.minPrice,
    this.maxPrice,
    this.selectedType,
    this.selectedCategory,
    this.selectedSubCategory
  ).subscribe((res: any) => {
    this.products = res;

    this.total = res.length; 

    this.cd.detectChanges();
  });
}

  view(id: number) {
    this.router.navigate(['/product', id]);
  }

  addToCart(id: number) {

    if (!this.isLoggedIn) { 
      alert("Please login first to add items to cart");
      return;
    }

    this.cartService.add(id, 1).subscribe({
      next: () => {
        alert("Added to cart");
      },
      error: () => {
        alert("Session expired. Please login again");
      }
    });
  }

  logout() {
  this.auth.logout().subscribe({
    next: () => {
      alert("Logged out successfully");

      this.isLoggedIn = false;

      localStorage.removeItem('loggedIn');
      localStorage.removeItem('role');

      this.router.navigate(['/auth/login']);
    },
    error: () => {
      alert("Logout failed");
    }
  });
}

loadFilters() {
  this.adminService.getTypes().subscribe((res: any) => {
    this.types = res;
  });

  this.adminService.getCategories().subscribe((res: any) => {
    this.categories = res;
  });

  this.adminService.getSubCategories().subscribe((res: any) => {
    this.subcategories = res;
  });
}
}