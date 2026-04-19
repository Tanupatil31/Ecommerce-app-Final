import { Component, OnInit } from '@angular/core';
import { Cart } from '../../services/cart';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {

  cart: any;
  total = 0;

  constructor(private cartService: Cart,private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadCart();
  }

loadCart() {
  this.cartService.getCart().subscribe((res: any) => {
    console.log("CART DATA:", res);

    this.cart = res;
    this.calculateTotal();

    this.cd.detectChanges(); 
  });
}

calculateTotal() {
  this.total = 0;

  if (this.cart?.items?.length) {
    for (let item of this.cart.items) {
      this.total += item.product.price * item.quantity;
    }
  }

  console.log("TOTAL:", this.total); 
}

  removeItem(id: number) {
    this.cartService.remove(id).subscribe(() => {
      this.loadCart();
    });
  }

  increase(item: any) {
  this.cartService.update(item.id, item.quantity + 1)
    .subscribe(() => this.loadCart());
}

decrease(item: any) {
  if (item.quantity > 1) {
    this.cartService.update(item.id, item.quantity - 1)
      .subscribe(() => this.loadCart());
  }
}
}