import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { AriaryPipe } from '@shared/pipes/ariary-pipe';
import { deliveryStatusObj } from '@shared/types/delivery';
import { PACKAGE_STATUS } from '@shared/types/package';
import { DeliveryPayment } from 'app/pages/dashboard/types/delivery-stats';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-dashboard-delivery-payments',
  imports: [
    ButtonModule,
    TooltipModule,
    AriaryPipe
  ],
  templateUrl: './dashboard-delivery-payments.html',
  styleUrl: './dashboard-delivery-payments.css',
})
export class DashboardDeliveryPayments {
  // vars
  data: InputSignal<DeliveryPayment[]> = input.required();
  totalDelivered: Signal<number> = computed(() => {
    return this.data().flatMap(p => p.deliveries).filter(p => p.status === deliveryStatusObj.finished).reduce((acc, cur) => acc + cur.payment, 0)
  });
}
