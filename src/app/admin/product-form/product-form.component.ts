import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../services/products.service';
import { CategoriesService } from '../../services/categories.service';
import { Product } from '../../model/product.model';

/**
 * Un seul composant pour l'ajout (/admin/products/new)
 * et la modification (/admin/products/edit/:id).
 */
@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productsService = inject(ProductsService);
  private categoriesService = inject(CategoriesService);
  private router = inject(Router);

  /** :id de l'URL (absent en mode ajout) */
  id = input<string>();
  isEdit = computed(() => !!this.id());

  categories = toSignal(this.categoriesService.getAll(), { initialValue: [] });
  submitted = false;
  saving = signal(false);
  error = signal('');

  productFormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', Validators.maxLength(300)],
    price: [0, [Validators.required, Validators.min(0.1)]],
    oldPrice: [null as number | null, Validators.min(0)],
    quantity: [0, [Validators.required, Validators.min(0)]],
    categoryId: [null as number | null, Validators.required],
    image: ['', Validators.required],
    rating: [4, [Validators.min(0), Validators.max(5)]],
    selected: [false],
    available: [true],
  });

  ngOnInit(): void {
    const id = this.id();
    if (id) {
      this.productsService.getProduct(Number(id)).subscribe({
        next: product => this.productFormGroup.patchValue(product),
        error: () => this.error.set('Produit introuvable'),
      });
    }
  }

  /** Pour afficher les erreurs en rouge (classe Bootstrap is-invalid) */
  isInvalid(name: string): boolean {
    const c = this.productFormGroup.get(name);
    return !!c && c.invalid && (c.touched || this.submitted);
  }

  onSaveProduct(): void {
    this.submitted = true;
    if (this.productFormGroup.invalid) return;

    const v = this.productFormGroup.getRawValue();
    const data: Omit<Product, 'id'> = {
      name: v.name ?? '',
      description: v.description ?? '',
      price: Number(v.price),
      oldPrice: v.oldPrice ? Number(v.oldPrice) : null,
      quantity: Number(v.quantity),
      categoryId: Number(v.categoryId),
      image: v.image ?? '',
      rating: Number(v.rating ?? 0),
      selected: !!v.selected,
      available: !!v.available,
    };

    this.saving.set(true);
    const request = this.isEdit()
      ? this.productsService.updateProduct({ ...data, id: Number(this.id()) })
      : this.productsService.save(data);

    request.subscribe({
      next: () => this.router.navigateByUrl('/admin/products'),
      error: () => {
        this.saving.set(false);
        this.error.set("Erreur lors de l'enregistrement");
      },
    });
  }
}
