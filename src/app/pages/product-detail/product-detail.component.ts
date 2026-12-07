import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { CartService } from '../../services/cart.service';
import { DataStateEnum, withDataState } from '../../state/product.state';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, DtPipe],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent {
  private productsService = inject(ProductsService);
  private categoriesService = inject(CategoriesService);
  cart = inject(CartService);

  /** :id de l'URL */
  id = input.required<string>();

  readonly DataStateEnum = DataStateEnum;
  state = toSignal(toObservable(this.id).pipe(
    switchMap(id => this.productsService.getProduct(Number(id)).pipe(withDataState()))
  ));
  categories = toSignal(this.categoriesService.getAll(), { initialValue: [] });

  product = computed(() => this.state()?.data);
  categoryName = computed(() => this.categories().find(c => c.id === this.product()?.categoryId)?.name ?? '');
  stars = computed(() => Math.round(this.product()?.rating ?? 0));

  quantity = signal(1);
  added = signal(false);

  changeQty(delta: number): void {
    const max = this.product()?.quantity ?? 1;
    this.quantity.update(q => Math.max(1, Math.min(max, q + delta)));
  }

  addToCart(): void {
    const p = this.product();
    if (!p) return;
    this.cart.add(p, this.quantity());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 2500);
  }
}
