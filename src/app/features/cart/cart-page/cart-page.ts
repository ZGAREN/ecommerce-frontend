import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { Cart } from '../../../core/models/cart.model';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css'
})
export class CartPage implements OnInit {
  cart = signal<Cart | null>(null);
  isLoading = signal(true);

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.isLoading.set(true);
    this.cartService.getCart().subscribe({
      next: (cart) => {
        this.cart.set(cart);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  updateQuantity(itemId: number, quantity: number): void {
    if (quantity < 1) return;
    this.cartService.updateItemQuantity(itemId, quantity).subscribe({
      next: (cart) => this.cart.set(cart),
      error: (err) => alert(err.error?.message || 'Erreur lors de la mise à jour')
    });
  }

  removeItem(itemId: number): void {
    this.cartService.removeItem(itemId).subscribe({
      next: (cart) => this.cart.set(cart)
    });
  }

  clearCart(): void {
    if (!confirm('Vider tout le panier ?')) return;
    this.cartService.clearCart().subscribe({
      next: () => this.loadCart()
    });
  }
}