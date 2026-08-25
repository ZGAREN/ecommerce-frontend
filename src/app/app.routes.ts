import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { ProductList } from './features/products/product-list/product-list';
import { CartPage } from './features/cart/cart-page/cart-page';
import { Checkout } from './features/orders/checkout/checkout';
import { OrderList } from './features/orders/order-list/order-list';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'products', component: ProductList },
  { path: 'cart', component: CartPage },
  { path: 'checkout', component: Checkout },
  { path: 'orders', component: OrderList },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];