import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService, FREE_SHIPPING_FROM } from '../../services/cart.service';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, DtPipe],
  templateUrl: './cart.component.html',
})
export class CartComponent {
  cart = inject(CartService);
  freeFrom = FREE_SHIPPING_FROM;
}
