import { Routes } from '@angular/router';
import { adminGuard } from '../guards/admin-guard';
import { AdminDashboard } from '../components/dashboard/dashboard';
import { Manageusers } from '../components/manageusers/manageusers';
import { Manageorders } from '../components/manageorders/manageorders';
import { Manageproducts } from '../components/manageproducts/manageproducts';
import { DahboardComponent } from '../components/dahboard-component/dahboard-component';


export const adminRoutes: Routes = [
  {
    path: '',
    component: AdminDashboard,
    canActivate: [adminGuard],
    children: [
      { path: '', component: DahboardComponent },
      { path: 'users', component: Manageusers },
      { path: 'orders', component: Manageorders },
      { path: 'products', component: Manageproducts }, 

    ]
  }
];