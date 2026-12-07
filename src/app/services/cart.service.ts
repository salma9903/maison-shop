import { Injectable, computed, effect, signal } from '@angular/core';
import { CartItem } from '../model/cart-item.model';
import { Product } from '../model/product.model';

const STORAGE_KEY = 'maison-shop-cart';
export const SHIPPING_FEE = 8;          // frais de livraison (DT)
export const FREE_SHIPPING_FROM = 200;  // livraison gratuite à partir de 200 DT

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.load());

  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().reduce((n, i) => n + i.quantity, 0));
  readonly subtotal = computed(() => this._items().reduce((s, i) => s + i.product.price * i.quantity, 0));
  readonly shipping = computed(() =>
    this.subtotal() === 0 || this.subtotal() >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE);
  readonly total = computed(() => this.subtotal() + this.shipping());

  constructor() {
    // Sauvegarde automatique du panier dans le navigateur
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items())));
  }

  add(product: Product, quantity = 1): void {
    if (product.quantity === 0) return;
    this._items.update(items => {
      const existing = items.find(i => i.product.id === product.id);
      if (existing) {
        const q = Math.min(existing.quantity + quantity, product.quantity);
        return items.map(i => i.product.id === product.id ? { ...i, quantity: q } : i);
      }
      return [...items, { product, quantity: Math.min(quantity, product.quantity) }];
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) return this.remove(productId);
    this._items.update(items => items.map(i =>
      i.product.id === productId ? { ...i, quantity: Math.min(quantity, i.product.quantity) } : i));
  }

  remove(productId: number): void {
    this._items.update(items => items.filter(i => i.product.id !== productId));
  }

  clear(): void {
    this._items.set([]);
  }

  private load(): CartItem[] {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'); } catch { return []; }
  }
}
