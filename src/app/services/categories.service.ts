import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../model/category.model';
import { API_URL } from '../api';

@Injectable({ providedIn: 'root' })
export class CategoriesService {
  private http = inject(HttpClient);
  private url = API_URL + '/categories';

  getAll(): Observable<Category[]> {
    return this.http.get<Category[]>(this.url);
  }

  save(category: Omit<Category, 'id'>): Observable<Category> {
    return this.http.post<Category>(this.url, category);
  }

  update(category: Category): Observable<Category> {
    return this.http.put<Category>(this.url + '/' + category.id, category);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
