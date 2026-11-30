import { Component, inject, OnDestroy, OnInit, signal, WritableSignal } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ChartModule } from 'primeng/chart';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { finalize, Subject, takeUntil } from 'rxjs';
import { DashboardService } from '../../dashboard-service';
import { TopOwner } from '../../types/top-owner';
import { NgStyle } from '@angular/common';
import { ImageModule } from 'primeng/image';

@Component({
  selector: 'app-dashboard-top-owner',
  imports: [
    ChartModule,
    AvatarModule,
    OverlayBadgeModule,
    ImageModule,
    NgStyle
],
  templateUrl: './dashboard-top-owner.html',
  styleUrl: './dashboard-top-owner.css',
})
export class DashboardTopOwner implements OnInit, OnDestroy {
  // services
  private readonly dashboardService: DashboardService = inject(DashboardService);
  
  // vars
  private readonly unsubecribe$: Subject<void> = new Subject<void>();
  protected data: WritableSignal<TopOwner[]> = signal([]);
  protected chartData: WritableSignal<any> = signal({});
  protected isLoading: WritableSignal<boolean> = signal(false);
  protected colors: WritableSignal<string[]> = signal([]);
  options: any;

  ngOnInit() {
    this.isLoading.set(true);
    this.initChart();
  }

  ngOnDestroy() {
    this.unsubecribe$.next();
    this.unsubecribe$.complete();
  }

  initChart() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    this.colors.set([
      documentStyle.getPropertyValue('--p-blue-300'),
      documentStyle.getPropertyValue('--p-gray-200'),
      documentStyle.getPropertyValue('--p-yellow-200')
    ]);

    this.dashboardService.getTopOwners().pipe(
      takeUntil(this.unsubecribe$),
      finalize(() => this.isLoading.set(false)),
    ).subscribe((response: TopOwner[]) => {
      this.data.set(response)
      this.chartData.set({
        labels: response.map(owner => owner.commercialName),
        datasets: [
          {
            data: response.map(owner => owner.totalPackages),
            backgroundColor: this.colors(),
            hoverBackgroundColor: [documentStyle.getPropertyValue('--p-blue-400'), documentStyle.getPropertyValue('--p-gray-300'), documentStyle.getPropertyValue('--p-yellow-300')],
          }
        ]
      });

      this.options = {
        cutout: '70%',
        plugins: {
          legend: {
            display: false
          }
        }
      };
    });
  }
}
