import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { Productdetails } from './components/product/productdetails/productdetails';
import { CartComponent } from './components/cart/cart';
import { authGuard } from './guards/auth-guard';
import { Checkout } from './components/checkout/checkout';
import { OrdersComponent } from './components/orders/orders';
import { SuccessComponent } from './components/success/success';
import { Profile } from './components/profile/profile';
import { Forgot } from './components/forgot/forgot';

export const routes: Routes = [
    { path: '', component: Home },
  { path: 'auth/login', component: Login },
  { path: 'auth/register', component: Register },
  { path: 'product/:id', component: Productdetails },
  { path: 'cart', component: CartComponent, canActivate: [authGuard] },
  { path: 'checkout', component: Checkout },
   { path: 'orders', component: OrdersComponent},
   { path: 'success', component: SuccessComponent },
   {
  path: 'admin',
  loadChildren: () => import('./admin/admin.routes').then(m => m.adminRoutes)
},
{ path: 'profile', component: Profile },
{path:'auth/forgot',component:Forgot}

];
