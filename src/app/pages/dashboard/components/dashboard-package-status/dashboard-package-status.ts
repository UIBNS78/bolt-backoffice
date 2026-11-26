import { Component, effect, inject, OnDestroy, signal, WritableSignal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { MeterGroupModule } from 'primeng/metergroup';
import { TooltipModule } from 'primeng/tooltip';
import { DashboardService } from '../../dashboard-service';
import { PackageStats } from '../../types/package-stats';
import { catchError, distinctUntilChanged, finalize, of, Subject, takeUntil } from 'rxjs';
import { SelectDateButton } from '../select-date-button/select-date-button';

@Component({
  selector: 'app-dashboard-package-status',
  imports: [
    ButtonModule,
    MeterGroupModule,
    TooltipModule,
    SelectDateButton,
  ],
  templateUrl: './dashboard-package-status.html',
  styleUrl: './dashboard-package-status.css',
})
export class DashboardPackageStatus implements OnDestroy {
  // services
  private readonly dashboardService: DashboardService = inject(DashboardService);

  // vars
  private readonly unsubscribe$: Subject<void> = new Subject<void>();
  protected isLoading: WritableSignal<boolean> = signal<boolean>(true);
  protected packageStats: WritableSignal<PackageStats[]> = signal<PackageStats[]>([]);
  protected selectedDate: WritableSignal<Date> = signal<Date>(new Date());
  protected hasError: WritableSignal<boolean> = signal<boolean>(false);

  constructor() {
    effect(() => {
      this.getPackageStats();
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  private getPackageStats(): void {
    this.isLoading.set(true);
    this.dashboardService.getPackageStats(this.selectedDate()).pipe(
      takeUntil(this.unsubscribe$),
      finalize(() => this.isLoading.set(false)),
      catchError(() => {
        this.hasError.set(true);
        return of([]);
      }),
      distinctUntilChanged()
    ).subscribe(response => {
      this.packageStats.set(response);
    });
  }
}
