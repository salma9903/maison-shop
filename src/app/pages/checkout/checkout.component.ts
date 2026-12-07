import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin, map, switchMap } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { OrdersService } from '../../services/orders.service';
import { ProductsService } from '../../services/products.service';
import { AuthService } from '../../services/auth.service';
import { Order } from '../../model/order.model';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, RouterLink, DtPipe],
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  private fb = inject(FormBuilder);
  private ordersService = inject(OrdersService);
  private productsService = inject(ProductsService);
  private auth = inject(AuthService);
  cart = inject(CartService);

  confirmed = signal<Order | null>(null);
  saving = signal(false);
  error = signal('');
  submitted = false;

  cities = ['Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Nabeul', 'Zaghouan', 'Bizerte', 'Béja', 'Jendouba',
            'Le Kef', 'Siliana', 'Sousse', 'Monastir', 'Mahdia', 'Sfax', 'Kairouan', 'Kasserine',
            'Sidi Bouzid', 'Gabès', 'Médenine', 'Tataouine', 'Gafsa', 'Tozeur', 'Kébili'];

  form = this.fb.nonNullable.group({
    fullName: [this.auth.user()?.fullName ?? '', [Validators.required, Validators.minLength(3)]],
    email: [this.auth.user()?.email ?? '', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[2-9]\d{7}$/)]], // 8 chiffres
    address: ['', Validators.required],
    city: ['', Validators.required],
    payment: ['livraison' as 'livraison' | 'carte', Validators.required],
  });

  isInvalid(name: 'fullName' | 'email' | 'phone' | 'address' | 'city'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted);
  }

  submit(): void {
    this.submitted = true;
    if (this.form.invalid || this.cart.items().length === 0) return;

    const { payment, ...customer } = this.form.getRawValue();
    const items = this.cart.items();
    const order: Omit<Order, 'id'> = {
      userId: this.auth.user()?.id ?? null,
      customer,
      items: items.map(i => ({
        productId: i.product.id, name: i.product.name, price: i.product.price,
        quantity: i.quantity, image: i.product.image,
      })),
      subtotal: this.cart.subtotal(),
      shipping: this.cart.shipping(),
      total: this.cart.total(),
      payment,
      status: 'en attente',
      date: new Date().toISOString(),
    };

    this.saving.set(true);
    this.error.set('');
    // 1) on enregistre la commande  2) on diminue le stock de chaque produit
    this.ordersService.create(order).pipe(
      switchMap(created => forkJoin(items.map(i =>
        this.productsService.getProduct(i.product.id).pipe(
          switchMap(p => this.productsService.updateQuantity(p.id, Math.max(0, p.quantity - i.quantity)))
        ))).pipe(map(() => created)))
    ).subscribe({
      next: created => {
        this.confirmed.set(created);
        this.cart.clear();
        this.saving.set(false);
      },
      error: () => {
        this.error.set("La commande n'a pas pu être enregistrée. Vérifiez que le serveur est lancé.");
        this.saving.set(false);
      },
    });
  }
}
