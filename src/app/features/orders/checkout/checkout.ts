import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {
  order = signal<Order | null>(null);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  constructor(private orderService: OrderService, private router: Router) {}

  confirmOrder(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.orderService.createOrder().subscribe({
      next: (order) => {
        this.order.set(order);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.error?.message || 'Erreur lors de la création de la commande');
      }
    });
  }
}