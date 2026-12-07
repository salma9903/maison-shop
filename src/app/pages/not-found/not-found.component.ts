import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="container text-center py-5">
      <h1 class="display-1 fw-bold text-brand">404</h1>
      <p class="lead">Cette page n'existe pas.</p>
      <a routerLink="/" class="btn btn-brand">Retour à l'accueil</a>
    </div>
  `,
})
export class NotFoundComponent {}
