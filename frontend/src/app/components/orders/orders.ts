import { Component, OnInit } from '@angular/core';
import { Order } from '../../services/order';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];
  expandedOrderId: number | null = null;

  constructor(private orderService: Order,private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders().subscribe((res: any) => {
      this.orders = res;
      console.log("ORDERS:", res);
      this.cd.detectChanges(); 
    });
  }

  

toggleDetails(id: number) {
  if (this.expandedOrderId === id) {
    this.expandedOrderId = null; 
  } else {
    this.expandedOrderId = id; 
  }
}
}