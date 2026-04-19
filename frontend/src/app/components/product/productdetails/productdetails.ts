import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../../services/product';
import { Cart } from '../../../services/cart';
import { Auth } from '../../../services/auth';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-productdetails',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productdetails.html',
  styleUrls: ['./productdetails.css']
})
export class Productdetails implements OnInit {

  product: any = null;
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private productService: Product,
    private cartService: Cart,
    private auth: Auth,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    //  check login
    this.auth.getMe().subscribe({
      next: () => this.isLoggedIn = true,
      error: () => this.isLoggedIn = false
    });

    //  load product
    this.productService.getById(id).subscribe((res: any) => {
      this.product = res;
      this.cd.detectChanges();
    });
  }

  addToCart() {
    if (!this.isLoggedIn) {
      alert("Please login first");
      return;
    }

    this.cartService.add(this.product.id, 1).subscribe({
      next: () => alert("Added to cart"),
      error: () => alert("Session expired")
    });
  }

  //  SHARE FEATURE
  share() {
    const url = window.location.href;

    navigator.clipboard.writeText(url);
    alert("Product link copied! Share it 🎉");
  }
}