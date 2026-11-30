import { NgClass } from '@angular/common';
import { Component, computed, input, InputSignal, signal, Signal, WritableSignal } from '@angular/core';
import { AriaryPipe } from '@shared/pipes/ariary-pipe';
import { DeliveryPricesStats } from 'app/pages/dashboard/types/delivery-stats';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { DeliveryPricesDialog } from './delivery-prices-dialog/delivery-prices-dialog';

@Component({
  selector: 'app-dashboard-delivery-prices',
  imports: [
    ButtonModule,
    TooltipModule,
    NgClass,
    AriaryPipe,
    DeliveryPricesDialog
  ],
  templateUrl: './dashboard-delivery-prices.html',
  styleUrl: './dashboard-delivery-prices.css',
})
export class DashboardDeliveryPrices {
  // vars
  data: InputSignal<DeliveryPricesStats> = input.required();
  protected openDetailsDialog: WritableSignal<boolean> = signal(false);
}
