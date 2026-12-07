import { Component, OnInit, inject, signal } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { AuthService } from '../../services/auth.service';
import { User } from '../../model/user.model';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
})
export class UsersComponent implements OnInit {
  private usersService = inject(UsersService);
  auth = inject(AuthService);

  users = signal<User[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.usersService.getAll().subscribe({
      next: users => this.users.set(users),
      error: () => this.error.set('Serveur injoignable (json-server lancé ?)'),
    });
  }

  isMe(u: User): boolean {
    return u.id === this.auth.user()?.id;
  }

  onToggleRole(u: User): void {
    const role = u.role === 'admin' ? 'client' : 'admin';
    if (!confirm(`Passer ${u.fullName} en « ${role} » ?`)) return;
    this.usersService.updateRole(u.id, role).subscribe(() =>
      this.users.update(list => list.map(x => x.id === u.id ? { ...x, role } : x)));
  }

  onDelete(u: User): void {
    if (confirm(`Supprimer le compte de ${u.fullName} ?`)) {
      this.usersService.delete(u.id).subscribe(() =>
        this.users.update(list => list.filter(x => x.id !== u.id)));
    }
  }
}
