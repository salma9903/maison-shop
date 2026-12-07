import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="container-fluid">
      <div class="row">
        <aside class="col-md-3 col-lg-2 bg-white border-end p-3" style="min-height: 80vh">
          <h6 class="text-uppercase text-muted small mb-3">Administration</h6>
          <div class="list-group list-group-flush">
            <a class="list-group-item list-group-item-action" routerLink="/admin" routerLinkActive="active"
               [routerLinkActiveOptions]="{ exact: true }"><i class="fa fa-dashboard fa-fw"></i> Tableau de bord</a>
            <a class="list-group-item list-group-item-action" routerLink="/admin/products" routerLinkActive="active">
              <i class="fa fa-cube fa-fw"></i> Produits</a>
            <a class="list-group-item list-group-item-action" routerLink="/admin/categories" routerLinkActive="active">
              <i class="fa fa-tags fa-fw"></i> Catégories</a>
            <a class="list-group-item list-group-item-action" routerLink="/admin/orders" routerLinkActive="active">
              <i class="fa fa-shopping-bag fa-fw"></i> Commandes</a>
            <a class="list-group-item list-group-item-action" routerLink="/admin/users" routerLinkActive="active">
              <i class="fa fa-users fa-fw"></i> Utilisateurs</a>
          </div>
          <hr />
          <a routerLink="/" class="small text-decoration-none"><i class="fa fa-external-link"></i> Voir la boutique</a>
        </aside>
        <section class="col-md-9 col-lg-10 p-4">
          <router-outlet />
        </section>
      </div>
    </div>
  `,
})
export class AdminLayoutComponent {}
