import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { DataStateEnum, withDataState } from '../../state/product.state';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

type SortKey = 'pertinence' | 'prix-asc' | 'prix-desc' | 'note';

@Component({
  selector: 'app-catalog',
  imports: [FormsModule, ProductCardComponent],
  templateUrl: './catalog.component.html',
})
export class CatalogComponent implements OnInit {
  private productsService = inject(ProductsService);
  private categoriesService = inject(CategoriesService);

  /** ?categorie=3 dans l'URL */
  categorie = input<string>();

  readonly DataStateEnum = DataStateEnum;
  state = toSignal(this.productsService.getAvailableProducts().pipe(withDataState()));
  categories = toSignal(this.categoriesService.getAll(), { initialValue: [] });

  search = signal('');
  selectedCategory = signal(0); // 0 = toutes
  sort = signal<SortKey>('pertinence');
  onlyInStock = signal(false);

  ngOnInit(): void {
    const id = Number(this.categorie());
    if (id) this.selectedCategory.set(id);
  }

  filtered = computed(() => {
    const list = this.state()?.data ?? [];
    const q = this.search().trim().toLowerCase();
    const cat = this.selectedCategory();
    const result = list.filter(p =>
      (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) &&
      (!cat || p.categoryId === cat) &&
      (!this.onlyInStock() || p.quantity > 0));
    switch (this.sort()) {
      case 'prix-asc': return [...result].sort((a, b) => a.price - b.price);
      case 'prix-desc': return [...result].sort((a, b) => b.price - a.price);
      case 'note': return [...result].sort((a, b) => b.rating - a.rating);
      default: return result;
    }
  });

  categoryName(id: number): string {
    return this.categories().find(c => c.id === id)?.name ?? '';
  }

  reset(): void {
    this.search.set('');
    this.selectedCategory.set(0);
    this.sort.set('pertinence');
    this.onlyInStock.set(false);
  }
}
