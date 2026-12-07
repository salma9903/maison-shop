import { Component, OnInit, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { Product } from '../../model/product.model';
import { AppDataState, DataStateEnum, withDataState } from '../../state/product.state';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, FormsModule, DtPipe],
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit {
  private productsService = inject(ProductsService);
  private categoriesService = inject(CategoriesService);
  private router = inject(Router);

  products$: Observable<AppDataState<Product[]>> | null = null;
  readonly DataStateEnum = DataStateEnum;
  categories = toSignal(this.categoriesService.getAll(), { initialValue: [] });
  filter: 'all' | 'selected' | 'available' | 'search' = 'all';
  private lastKeyword = '';

  ngOnInit(): void {
    this.onGetAllProducts();
  }

  onGetAllProducts(): void {
    this.filter = 'all';
    this.products$ = this.productsService.getAllProducts().pipe(withDataState());
  }

  onGetSelectedProducts(): void {
    this.filter = 'selected';
    this.products$ = this.productsService.getSelectedProducts().pipe(withDataState());
  }

  onGetAvailableProducts(): void {
    this.filter = 'available';
    this.products$ = this.productsService.getAvailableProducts().pipe(withDataState());
  }

  onSearch(dataForm: { keyword: string }): void {
    this.filter = 'search';
    this.lastKeyword = dataForm.keyword ?? '';
    this.products$ = this.productsService.searchProducts(this.lastKeyword).pipe(withDataState());
  }

  /** Recharge la liste avec le filtre en cours (après une suppression) */
  private reload(): void {
    switch (this.filter) {
      case 'selected': return this.onGetSelectedProducts();
      case 'available': return this.onGetAvailableProducts();
      case 'search': return this.onSearch({ keyword: this.lastKeyword });
      default: return this.onGetAllProducts();
    }
  }

  onSelect(p: Product): void {
    this.productsService.select(p).subscribe(data => p.selected = data.selected);
  }

  onToggleAvailable(p: Product): void {
    this.productsService.toggleAvailable(p).subscribe(data => p.available = data.available);
  }

  onDelete(p: Product): void {
    if (confirm(`Supprimer « ${p.name} » ?`)) {
      this.productsService.deleteProduct(p.id).subscribe(() => this.reload());
    }
  }

  onNewProduct(): void {
    this.router.navigateByUrl('/admin/products/new');
  }

  onEdit(p: Product): void {
    this.router.navigateByUrl('/admin/products/edit/' + p.id);
  }

  categoryName(id: number): string {
    return this.categories().find(c => c.id === id)?.name ?? '—';
  }
}
