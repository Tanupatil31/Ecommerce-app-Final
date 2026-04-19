import { Component, OnInit } from '@angular/core';
import { Admin } from '../../services/admin';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-manageorders',
  imports: [CommonModule],
  templateUrl: './manageorders.html',
  styleUrl: './manageorders.css',
})
export class Manageorders implements OnInit{
    orders: any[] = [];
   selectedOrderId: number | null = null;
   selectedOrder: any = null;

  constructor(private admin: Admin,private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.admin.getOrders().subscribe((res: any) => {
      this.orders = res;
      this.cd.detectChanges();
    });
  }

  

viewOrder(id: number) {

  console.log("Clicked order:", id);

  if (this.selectedOrderId === id) {
    this.selectedOrderId = null;
    this.selectedOrder = null;
    return;
  }

  this.selectedOrderId = id;
  this.selectedOrder = null;

  this.admin.getOrderById(id).subscribe({
    next: (res: any) => {
      console.log("API RESPONSE:", res);

      this.selectedOrder = { ...res };  

      this.cd.detectChanges();        
    },
    error: (err) => {
      console.error("API ERROR:", err);
    }
  });
}

closeDetails() {
  this.selectedOrder = null;
}

}
