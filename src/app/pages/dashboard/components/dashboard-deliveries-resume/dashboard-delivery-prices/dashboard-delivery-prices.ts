import { Component, input, InputSignal } from '@angular/core';
import { DeliveryPricesStats } from 'app/pages/dashboard/types/delivery-stats';

@Component({
  selector: 'app-dashboard-delivery-prices',
  imports: [],
  templateUrl: './dashboard-delivery-prices.html',
  styleUrl: './dashboard-delivery-prices.css',
})
export class DashboardDeliveryPrices {
  // vars
  data: InputSignal<DeliveryPricesStats> = input.required();
}
