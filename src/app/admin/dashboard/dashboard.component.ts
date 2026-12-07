import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { ProductsService } from '../../services/products.service';
import { OrdersService } from '../../services/orders.service';
import { UsersService } from '../../services/users.service';
import { CategoriesService } from '../../services/categories.service';
import { DataStateEnum, withDataState } from '../../state/product.state';
import { STATUS_BADGE } from '../../model/order.model';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink, DtPipe],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private productsService = inject(ProductsService);
  private ordersService = inject(OrdersService);
  private usersService = inject(UsersService);
  private categoriesService = inject(CategoriesService);

  readonly DataStateEnum = DataStateEnum;
  readonly STATUS_BADGE = STATUS_BADGE;

  // On charge tout en parallèle avec forkJoin
  state = toSignal(forkJoin({
    products: this.productsService.getAllProducts(),
    orders: this.ordersService.getAll(),
    users: this.usersService.getAll(),
    categories: this.categoriesService.getAll(),
  }).pipe(withDataState()));

  stats = computed(() => {
    const d = this.state()?.data;
    if (!d) return null;
    const validOrders = d.orders.filter(o => o.status !== 'annulée');
    const revenue = validOrders.reduce((s, o) => s + o.total, 0);

    // Chiffre d'affaires par catégorie
    const byCategory = d.categories.map(c => {
      const total = validOrders.flatMap(o => o.items)
        .filter(it => d.products.find(p => p.id === it.productId)?.categoryId === c.id)
        .reduce((s, it) => s + it.price * it.quantity, 0);
      return { name: c.name, total };
    }).sort((a, b) => b.total - a.total);
    const max = Math.max(1, ...byCategory.map(c => c.total));

    return {
      products: d.products.length,
      outOfStock: d.products.filter(p => p.quantity === 0).length,
      lowStock: d.products.filter(p => p.quantity < 5),
      orders: d.orders.length,
      pending: d.orders.filter(o => o.status === 'en attente').length,
      revenue,
      clients: d.users.filter(u => u.role === 'client').length,
      lastOrders: d.orders.slice(0, 5),
      byCategory: byCategory.map(c => ({ ...c, percent: Math.round((c.total / max) * 100) })),
    };
  });
}
