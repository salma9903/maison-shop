import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { adminGuard, authGuard } from './guards/auth.guards';

export const routes: Routes = [
  // ----- Boutique (client) -----
  { path: '', component: HomeComponent, title: 'Maison & Co' },
  { path: 'catalogue', title: 'Catalogue', loadComponent: () => import('./pages/catalog/catalog.component').then(m => m.CatalogComponent) },
  { path: 'produit/:id', loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },
  { path: 'panier', title: 'Panier', loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent) },
  { path: 'commande', title: 'Commande', canActivate: [authGuard], loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'mes-commandes', title: 'Mes commandes', canActivate: [authGuard], loadComponent: () => import('./pages/my-orders/my-orders.component').then(m => m.MyOrdersComponent) },
  { path: 'login', title: 'Connexion', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', title: 'Inscription', loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent) },

  // ----- Espace admin (protégé par adminGuard) -----
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./admin/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { path: '', title: 'Admin — Tableau de bord', loadComponent: () => import('./admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'products', title: 'Admin — Produits', loadComponent: () => import('./admin/products/products.component').then(m => m.ProductsComponent) },
      { path: 'products/new', title: 'Admin — Nouveau produit', loadComponent: () => import('./admin/product-form/product-form.component').then(m => m.ProductFormComponent) },
      { path: 'products/edit/:id', title: 'Admin — Modifier le produit', loadComponent: () => import('./admin/product-form/product-form.component').then(m => m.ProductFormComponent) },
      { path: 'categories', title: 'Admin — Catégories', loadComponent: () => import('./admin/categories/categories.component').then(m => m.CategoriesComponent) },
      { path: 'orders', title: 'Admin — Commandes', loadComponent: () => import('./admin/orders/orders.component').then(m => m.OrdersComponent) },
      { path: 'users', title: 'Admin — Utilisateurs', loadComponent: () => import('./admin/users/users.component').then(m => m.UsersComponent) },
    ],
  },

  { path: '**', loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent) },
];
