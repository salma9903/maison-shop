import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { CategoriesService } from '../../services/categories.service';
import { ProductsService } from '../../services/products.service';
import { Category } from '../../model/category.model';

@Component({
  selector: 'app-categories',
  imports: [ReactiveFormsModule],
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private categoriesService = inject(CategoriesService);
  private productsService = inject(ProductsService);

  categories = signal<Category[]>([]);
  productCount = signal<Record<number, number>>({});
  editing = signal<Category | null>(null);
  error = signal('');
  submitted = false;

  /** Quelques icônes font-awesome 4.7 adaptées à la maison */
  icons = ['fa-cutlery', 'fa-television', 'fa-bed', 'fa-bath', 'fa-paint-brush', 'fa-archive',
           'fa-lightbulb-o', 'fa-leaf', 'fa-coffee', 'fa-gift', 'fa-wrench', 'fa-tag'];

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    icon: ['fa-tag', Validators.required],
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    forkJoin({ categories: this.categoriesService.getAll(), products: this.productsService.getAllProducts() })
      .subscribe({
        next: ({ categories, products }) => {
          this.categories.set(categories);
          const count: Record<number, number> = {};
          products.forEach(p => count[p.categoryId] = (count[p.categoryId] ?? 0) + 1);
          this.productCount.set(count);
        },
        error: () => this.error.set('Serveur injoignable (json-server lancé ?)'),
      });
  }

  onSave(): void {
    this.submitted = true;
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    const current = this.editing();
    const request = current
      ? this.categoriesService.update({ ...value, id: current.id })
      : this.categoriesService.save(value);
    request.subscribe(() => {
      this.onCancel();
      this.load();
    });
  }

  onEdit(c: Category): void {
    this.editing.set(c);
    this.form.setValue({ name: c.name, icon: c.icon });
  }

  onCancel(): void {
    this.editing.set(null);
    this.submitted = false;
    this.form.reset({ name: '', icon: 'fa-tag' });
  }

  onDelete(c: Category): void {
    const n = this.productCount()[c.id] ?? 0;
    if (n > 0) {
      alert(`Impossible : ${n} produit(s) utilisent la catégorie « ${c.name} ». Changez-les de catégorie d'abord.`);
      return;
    }
    if (confirm(`Supprimer la catégorie « ${c.name} » ?`)) {
      this.categoriesService.delete(c.id).subscribe(() => this.load());
    }
  }
}
