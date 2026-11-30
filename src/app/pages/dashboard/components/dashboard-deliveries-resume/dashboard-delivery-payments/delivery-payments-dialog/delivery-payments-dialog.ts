import { Component, computed, input, InputSignal, output, OutputEmitterRef, Signal } from '@angular/core';
import { AriaryPipe } from '@shared/pipes/ariary-pipe';
import { deliveryStatusObj } from '@shared/types/delivery';
import { DeliveryPayment } from 'app/pages/dashboard/types/delivery-stats';
import { MenuItem } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { PanelMenuModule } from 'primeng/panelmenu';

@Component({
  selector: 'app-delivery-payments-dialog',
  imports: [
    DialogModule,
    PanelMenuModule,
    AriaryPipe
  ],
  templateUrl: './delivery-payments-dialog.html',
  styleUrl: './delivery-payments-dialog.css',
})
export class DeliveryPaymentsDialog {
  // vars
  visible: InputSignal<boolean> = input.required();
  closeEmitter: OutputEmitterRef<void> = output<void>();
  data: InputSignal<DeliveryPayment[]> = input.required();
  protected payments: Signal<MenuItem[]> = computed(() => this.data().map(p => ({
    label: p.commercialName,
    icon: "pi pi-shop",
    payment: p.deliveries.reduce((acc, cur) => acc + cur.payment, 0),
    items: p.deliveries.map(d => ({
      label: d.name,
      icon: "pi pi-bolt",
      payment: d.payment
    }))
  })));
  protected total: Signal<number> = computed(() => this.data().flatMap(p => p.deliveries).filter(d => d.status === deliveryStatusObj.finished).reduce((acc, cur) => acc + cur.payment, 0))
}
