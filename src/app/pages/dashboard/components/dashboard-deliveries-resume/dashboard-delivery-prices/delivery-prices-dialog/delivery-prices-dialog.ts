import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { AriaryPipe } from '@shared/pipes/ariary-pipe';
import { DeliveryPricesStats } from 'app/pages/dashboard/types/delivery-stats';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { PanelMenuModule } from 'primeng/panelmenu';

@Component({
  selector: 'app-delivery-prices-dialog',
  imports: [
    DialogModule,
    DividerModule,
    PanelMenuModule,
    AriaryPipe
  ],
  templateUrl: './delivery-prices-dialog.html',
  styleUrl: './delivery-prices-dialog.css',
})
export class DeliveryPricesDialog {
  // vars
  visible: InputSignal<boolean> = input.required();
  closeEmitter: OutputEmitterRef<void> = output<void>();
  data: InputSignal<DeliveryPricesStats> = input.required();
}
