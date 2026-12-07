import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderStatus } from '../model/order.model';
import { API_URL } from '../api';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private http = inject(HttpClient);
  private url = API_URL + '/orders';

  /** Toutes les commandes, les plus récentes d'abord */
  getAll(): Observable<Order[]> {
    return this.http.get<Order[]>(this.url + '?_sort=date&_order=desc');
  }

  getByUser(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.url}?userId=${userId}&_sort=date&_order=desc`);
  }

  create(order: Omit<Order, 'id'>): Observable<Order> {
    return this.http.post<Order>(this.url, order);
  }

  updateStatus(id: number, status: OrderStatus): Observable<Order> {
    return this.http.patch<Order>(this.url + '/' + id, { status });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
