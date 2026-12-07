import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../model/product.model';
import { API_URL } from '../api';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private host = API_URL;

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + '/products');
  }

  getSelectedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + '/products?selected=true');
  }

  getAvailableProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + '/products?available=true');
  }

  /** Produits mis en avant ET visibles : utilisés sur la page d'accueil */
  getFeaturedProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + '/products?selected=true&available=true');
  }

  searchProducts(keyword: string): Observable<Product[]> {
    return this.http.get<Product[]>(this.host + '/products?name_like=' + encodeURIComponent(keyword));
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(this.host + '/products/' + id);
  }

  /** Inverse "selected" (mis en avant) */
  select(product: Product): Observable<Product> {
    return this.http.patch<Product>(this.host + '/products/' + product.id, { selected: !product.selected });
  }

  /** Inverse "available" (visible dans la boutique) */
  toggleAvailable(product: Product): Observable<Product> {
    return this.http.patch<Product>(this.host + '/products/' + product.id, { available: !product.available });
  }

  save(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(this.host + '/products', product);
  }

  updateProduct(product: Product): Observable<Product> {
    return this.http.put<Product>(this.host + '/products/' + product.id, product);
  }

  updateQuantity(id: number, quantity: number): Observable<Product> {
    return this.http.patch<Product>(this.host + '/products/' + id, { quantity });
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(this.host + '/products/' + id);
  }
}
