import { NgClass } from '@angular/common';
import { Component, input, InputSignal } from '@angular/core';
import { DeliveryCounts } from 'app/pages/dashboard/types/delivery-stats';
import { MeterGroupModule } from 'primeng/metergroup';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-dashboard-delivery-counts',
  imports: [
    MeterGroupModule,
    TooltipModule,
    NgClass
],
  templateUrl: './dashboard-delivery-counts.html',
  styleUrl: './dashboard-delivery-counts.css',
})
export class DashboardDeliveryCounts {
  // vars
  data: InputSignal<DeliveryCounts> = input.required();
}
