import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, map, switchMap, throwError } from 'rxjs';
import { SessionUser, User } from '../model/user.model';
import { API_URL } from '../api';

const STORAGE_KEY = 'maison-shop-user';

/**
 * Authentification simplifiée pour le TP : on cherche l'utilisateur dans db.json.
 * ⚠️ En production il faudrait un vrai back-end (mots de passe hachés + JWT).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly _user = signal<SessionUser | null>(this.load());
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);
  readonly isAdmin = computed(() => this._user()?.role === 'admin');

  login(email: string, password: string): Observable<SessionUser> {
    return this.http.get<User[]>(`${API_URL}/users`, { params: { email, password } }).pipe(
      map(users => {
        if (users.length === 0) throw new Error('E-mail ou mot de passe incorrect');
        return this.setUser(users[0]);
      })
    );
  }

  register(data: { fullName: string; email: string; password: string }): Observable<SessionUser> {
    return this.http.get<User[]>(`${API_URL}/users`, { params: { email: data.email } }).pipe(
      switchMap(existing => existing.length
        ? throwError(() => new Error('Cet e-mail est déjà utilisé'))
        : this.http.post<User>(`${API_URL}/users`, { ...data, role: 'client' })),
      map(user => this.setUser(user))
    );
  }

  logout(): void {
    this._user.set(null);
    localStorage.removeItem(STORAGE_KEY);
    this.router.navigateByUrl('/');
  }

  private setUser(user: User): SessionUser {
    const { password: _pwd, ...session } = user;
    this._user.set(session);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    return session;
  }

  private load(): SessionUser | null {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'); } catch { return null; }
  }
}
