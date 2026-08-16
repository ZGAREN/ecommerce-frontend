import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  products = signal<Product[]>([]);
  searchTerm = '';
  isLoading = signal(true);

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.productService.getAllProducts().subscribe({
      next: (page) => {
        this.products.set(page.content);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.loadProducts();
      return;
    }
    this.isLoading.set(true);
    this.productService.searchProducts(this.searchTerm).subscribe({
      next: (page) => {
        this.products.set(page.content);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  addToCart(productId: number): void {
    this.cartService.addToCart({ productId, quantity: 1 }).subscribe({
      next: () => alert('Produit ajouté au panier !'),
      error: (err) => alert(err.error?.message || 'Erreur lors de l\'ajout au panier')
    });
  }
}