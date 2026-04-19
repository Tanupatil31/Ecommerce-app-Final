import { Component, OnInit } from '@angular/core';
import { Cart } from '../../services/cart';
import { Order } from '../../services/order';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class Checkout implements OnInit {

  cart: any;
  total = 0;
  paymentMethod = '';

  constructor(
    private cartService: Cart,
    private orderService: Order,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

 ngOnInit() {
  console.log("Checkout Loaded ");
  this.loadCart();
}

 loadCart() {
  this.cartService.getCart().subscribe((res: any) => {
    console.log("CHECKOUT CART:", res); 

    this.cart = res;
    this.calculateTotal();
    this.cd.detectChanges(); 
  });
}

  calculateTotal() {
    this.total = 0;
    if (this.cart?.items) {
      for (let item of this.cart.items) {
        this.total += item.product.price * item.quantity;
      }
    }
  }

  placeOrder() {
    if (!this.paymentMethod) {
      alert("Please select payment method");
      return;
    }

    this.orderService.checkout(this.paymentMethod)
      .subscribe((res: any) => {
        alert("Order placed successfully!");
        this.router.navigate(['/success']);  // redirect
      });
  }
}