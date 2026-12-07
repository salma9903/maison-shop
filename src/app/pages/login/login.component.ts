import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  /** ?returnUrl=/commande : page où revenir après connexion */
  returnUrl = input<string>();

  error = signal('');
  loading = signal(false);
  submitted = false;

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) return;
    const { email, password } = this.form.getRawValue();
    this.loading.set(true);
    this.auth.login(email, password).subscribe({
      next: user => {
        this.loading.set(false);
        this.router.navigateByUrl(this.returnUrl() || (user.role === 'admin' ? '/admin' : '/'));
      },
      error: err => {
        this.loading.set(false);
        this.error.set(err.status === 0 ? 'Serveur injoignable (json-server lancé ?)' : err.message);
      },
    });
  }
}
