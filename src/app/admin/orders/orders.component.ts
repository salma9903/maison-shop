import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrdersService } from '../../services/orders.service';
import { ORDER_STATUSES, Order, OrderStatus, STATUS_BADGE } from '../../model/order.model';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-orders',
  imports: [DatePipe, FormsModule, DtPipe],
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  private ordersService = inject(OrdersService);

  readonly statuses = ORDER_STATUSES;
  readonly STATUS_BADGE = STATUS_BADGE;

  orders = signal<Order[]>([]);
  loading = signal(true);
  error = signal('');
  statusFilter = signal<OrderStatus | ''>('');
  search = signal('');
  expanded = signal<number | null>(null);

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.orders().filter(o =>
      (!this.statusFilter() || o.status === this.statusFilter()) &&
      (!q || o.customer.fullName.toLowerCase().includes(q) || String(o.id) === q || o.customer.city.toLowerCase().includes(q)));
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.ordersService.getAll().subscribe({
      next: orders => { this.orders.set(orders); this.loading.set(false); },
      error: () => { this.error.set('Serveur injoignable (json-server lancé ?)'); this.loading.set(false); },
    });
  }

  toggle(id: number): void {
    this.expanded.update(current => current === id ? null : id);
  }

  onChangeStatus(order: Order, status: OrderStatus): void {
    this.ordersService.updateStatus(order.id, status).subscribe(updated =>
      this.orders.update(list => list.map(o => o.id === updated.id ? { ...o, status: updated.status } : o)));
  }

  onDelete(order: Order): void {
    if (confirm(`Supprimer la commande n° ${order.id} ?`)) {
      this.ordersService.delete(order.id).subscribe(() =>
        this.orders.update(list => list.filter(o => o.id !== order.id)));
    }
  }
}
