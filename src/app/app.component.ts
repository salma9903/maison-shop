import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBarComponent],
  template: `
    <app-nav-bar />
    <main style="min-height: 75vh"><router-outlet /></main>
    <footer class="bg-dark text-white-50 py-4 mt-5">
      <div class="container d-flex flex-wrap justify-content-between gap-2 small">
        <span>© {{ year }} Maison &amp; Co — Fournitures pour la maison</span>
        <span><i class="fa fa-truck"></i> Livraison partout en Tunisie</span>
      </div>
    </footer>
  `,
})
export class AppComponent {
  year = new Date().getFullYear();
}
