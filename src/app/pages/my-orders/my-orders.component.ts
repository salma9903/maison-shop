import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { OrdersService } from '../../services/orders.service';
import { AuthService } from '../../services/auth.service';
import { DataStateEnum, withDataState } from '../../state/product.state';
import { STATUS_BADGE } from '../../model/order.model';
import { DtPipe } from '../../pipes/dt.pipe';

@Component({
  selector: 'app-my-orders',
  imports: [DatePipe, RouterLink, DtPipe],
  templateUrl: './my-orders.component.html',
})
export class MyOrdersComponent {
  private ordersService = inject(OrdersService);
  private auth = inject(AuthService);

  readonly DataStateEnum = DataStateEnum;
  readonly STATUS_BADGE = STATUS_BADGE;
  state = toSignal(this.ordersService.getByUser(this.auth.user()!.id).pipe(withDataState()));
}
