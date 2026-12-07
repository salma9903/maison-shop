import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../model/product.model';
import { CartService } from '../../services/cart.service';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, DtPipe],
  template: `
    <div class="card card-product h-100 border-0 shadow-sm">
      <a [routerLink]="['/produit', product().id]" class="position-relative">
        <img [src]="product().image" [alt]="product().name" class="card-img-top" loading="lazy" />
        @if (product().oldPrice) {
          <span class="badge bg-danger position-absolute top-0 start-0 m-2">Promo</span>
        }
        @if (product().quantity === 0) {
          <span class="badge bg-secondary position-absolute top-0 end-0 m-2">Rupture</span>
        }
      </a>
      <div class="card-body d-flex flex-column">
        @if (categoryName()) { <small class="text-muted text-uppercase">{{ categoryName() }}</small> }
        <a [routerLink]="['/produit', product().id]" class="text-decoration-none text-dark">
          <h6 class="card-title mt-1">{{ product().name }}</h6>
        </a>
        <div class="mb-3">
          <span class="fw-bold text-brand fs-5">{{ product().price | dt }}</span>
          @if (product().oldPrice) {
            <s class="text-muted small ms-2">{{ product().oldPrice | dt }}</s>
          }
        </div>
        <button class="btn btn-brand mt-auto" [disabled]="product().quantity === 0" (click)="cart.add(product())">
          <i class="fa fa-cart-plus"></i> Ajouter au panier
        </button>
      </div>
    </div>
  `,
})
export class ProductCardComponent {
  product = input.required<Product>();
  categoryName = input<string>();
  cart = inject(CartService);
}
