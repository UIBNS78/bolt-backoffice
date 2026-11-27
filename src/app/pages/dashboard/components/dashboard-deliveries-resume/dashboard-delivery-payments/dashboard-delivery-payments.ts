import { Component, input, InputSignal } from '@angular/core';
import { DeliveryPayment } from 'app/pages/dashboard/types/delivery-stats';

@Component({
  selector: 'app-dashboard-delivery-payments',
  imports: [],
  templateUrl: './dashboard-delivery-payments.html',
  styleUrl: './dashboard-delivery-payments.css',
})
export class DashboardDeliveryPayments {
  // vars
  data: InputSignal<DeliveryPayment[]> = input.required();
}
