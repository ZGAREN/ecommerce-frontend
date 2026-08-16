import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Page, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  getAllProducts(page: number = 0, size: number = 12): Observable<Page<Product>> {
    return this.http.get<Page<Product>>(`${this.apiUrl}?page=${page}&size=${size}`);
  }

  searchProducts(name: string, page: number = 0): Observable<Page<Product>> {
    return this.http.get<Page<Product>>(`${this.apiUrl}/search?name=${name}&page=${page}`);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
}