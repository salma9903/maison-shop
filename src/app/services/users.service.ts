import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Role, User } from '../model/user.model';
import { API_URL } from '../api';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  private url = API_URL + '/users';

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }

  updateRole(id: number, role: Role): Observable<User> {
    return this.http.patch<User>(this.url + '/' + id, { role });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(this.url + '/' + id);
  }
}
