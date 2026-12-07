import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

/** Validateur de groupe : les deux mots de passe doivent être identiques */
function samePasswords(group: AbstractControl): ValidationErrors | null {
  return group.get('password')?.value === group.get('confirm')?.value ? null : { mismatch: true };
}

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  error = signal('');
  loading = signal(false);
  submitted = false;

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirm: ['', Validators.required],
  }, { validators: samePasswords });

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) return;
    const { confirm: _c, ...data } = this.form.getRawValue();
    this.loading.set(true);
    this.auth.register(data).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: err => {
        this.loading.set(false);
        this.error.set(err.status === 0 ? 'Serveur injoignable (json-server lancé ?)' : err.message);
      },
    });
  }
}
