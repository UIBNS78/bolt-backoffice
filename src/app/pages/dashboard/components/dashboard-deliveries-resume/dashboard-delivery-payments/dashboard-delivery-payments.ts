import { Component, computed, input, InputSignal, signal, Signal, WritableSignal } from '@angular/core';
import { AriaryPipe } from '@shared/pipes/ariary-pipe';
import { deliveryStatusObj } from '@shared/types/delivery';
import { DeliveryPayment } from 'app/pages/dashboard/types/delivery-stats';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { DeliveryPaymentsDialog } from './delivery-payments-dialog/delivery-payments-dialog';

@Component({
  selector: 'app-dashboard-delivery-payments',
  imports: [
    ButtonModule,
    TooltipModule,
    AriaryPipe,
    DeliveryPaymentsDialog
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
  protected openDetailsDialog: WritableSignal<boolean> = signal(false);
}
