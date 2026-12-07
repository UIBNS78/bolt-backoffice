import { Component, effect, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { DashboardDeliveryCounts } from './dashboard-delivery-counts/dashboard-delivery-counts';
import { DashboardDeliveryPayments } from './dashboard-delivery-payments/dashboard-delivery-payments';
import { DashboardDeliveryPrices } from './dashboard-delivery-prices/dashboard-delivery-prices';
import { SelectDateButton } from '../select-date-button/select-date-button';
import { DashboardService } from '../../dashboard-service';
import { finalize, Subject, takeUntil } from 'rxjs';
import { DeliveryStats, deliveryStatsDefaultValues } from '../../types/delivery-stats';
import { DividerModule } from 'primeng/divider';
import { PusherService } from 'core/services/pusher-service';
import { pusherChannel, pusherEvent } from '@shared/constants/common';

@Component({
  selector: 'app-dashboard-delivery-stats',
  imports: [
    SelectDateButton,
    DashboardDeliveryCounts,
    DashboardDeliveryPayments,
    DashboardDeliveryPrices,
    DividerModule
  ],
  templateUrl: './dashboard-delivery-stats.html',
  styleUrl: './dashboard-delivery-stats.css',
})
export class DashboardDeliveryStats implements OnInit, OnDestroy {
  // services
  private readonly pusherService: PusherService = inject(PusherService);
  private readonly dashboardService: DashboardService = inject(DashboardService);

  // vars
  private readonly unsubscribe$: Subject<void> = new Subject<void>();
  protected data: WritableSignal<DeliveryStats> = signal(deliveryStatsDefaultValues);
  protected isLoading: WritableSignal<boolean> = signal(false);
  protected selectedDate: WritableSignal<Date> = signal(new Date());
  
  constructor() {
    effect(() => {
      this.isLoading.set(true);
      this.loadData();
    });
  }
  
  ngOnInit(): void {
    this.pusherService.listen<void>(pusherChannel.ADMIN, pusherEvent.DELIVERY_AND_PACKAGE).pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(() => this.loadData());
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  private loadData(): void {
    this.dashboardService.getDeliveryStats(this.selectedDate()).pipe(
      takeUntil(this.unsubscribe$),
      finalize(() => this.isLoading.set(false))
    ).subscribe(response => {
      this.data.set(response);
    });
  }
}
