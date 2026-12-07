import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { DataStateEnum, withDataState } from '../../state/product.state';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  imports: [AsyncPipe, RouterLink, ProductCardComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  private productsService = inject(ProductsService);
  private categoriesService = inject(CategoriesService);

  readonly DataStateEnum = DataStateEnum;
  featured$ = this.productsService.getFeaturedProducts().pipe(withDataState());
  categories = toSignal(this.categoriesService.getAll(), { initialValue: [] });
}
