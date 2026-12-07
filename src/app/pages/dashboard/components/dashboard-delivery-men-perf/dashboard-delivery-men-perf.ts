import { Component, effect, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { DashboardService } from '../../dashboard-service';
import { finalize, Subject, takeUntil } from 'rxjs';
import { DmPerformance } from '../../types/dm-performance';
import { SelectDateButton } from '../select-date-button/select-date-button';
import { AriaryPipe } from '@shared/pipes/ariary-pipe';
import { TooltipModule } from 'primeng/tooltip';
import { PusherService } from 'core/services/pusher-service';
import { pusherChannel, pusherEvent } from '@shared/constants/common';

@Component({
  selector: 'app-dashboard-delivery-men-perf',
  imports: [
    TableModule,
    FormsModule,
    TagModule,
    ButtonModule,
    SelectDateButton,
    AriaryPipe,
    TooltipModule
  ],
  templateUrl: './dashboard-delivery-men-perf.html',
  styleUrl: './dashboard-delivery-men-perf.css',
})
export class DashboardDeliveryMenPerf implements OnInit, OnDestroy {
  // services
  private readonly pusherService: PusherService = inject(PusherService);
  private readonly dashboardService: DashboardService = inject(DashboardService);
  
  // vars
  private readonly unsubscribe$: Subject<void> = new Subject<void>();
  protected data: WritableSignal<DmPerformance[]> = signal([]);
  protected isLoading: WritableSignal<boolean> = signal(false);
  protected selectedDate: WritableSignal<Date> = signal(new Date());

  constructor() {
    effect(() => {
      this.loadData();
    });
  }
    
  ngOnInit(): void {
    this.pusherService.listen<void>(pusherChannel.ADMIN, pusherEvent.PACKAGE).pipe(
      takeUntil(this.unsubscribe$)
    ).subscribe(() => this.loadData());
  }
  
  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  private loadData(): void {
    this.isLoading.set(true);
    this.dashboardService.getDmPerformance(this.selectedDate()).pipe(
      takeUntil(this.unsubscribe$),
      finalize(() => this.isLoading.set(false))
    ).subscribe((response) => {
      this.data.set(response);
    });
  }
}
