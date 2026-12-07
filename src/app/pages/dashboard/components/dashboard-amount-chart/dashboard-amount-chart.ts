import { Component, computed, effect, inject, OnDestroy, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ChartModule } from 'primeng/chart';
import { ButtonModule } from 'primeng/button';
import { CHART_FILTER, ChartFilterType } from '../../types/chart-resume';
import { finalize, Subject, takeUntil } from 'rxjs';
import { DashboardService } from '../../dashboard-service';
import { SelectDateRangeButton } from './select-date-range-button/select-date-range-button';
import { eachYearOfInterval, subYears } from 'date-fns';
import { PusherService } from 'core/services/pusher-service';
import { pusherChannel, pusherEvent } from '@shared/constants/common';

@Component({
  selector: 'app-dashboard-amount-chart',
  imports: [
    FormsModule,
    SelectButtonModule,
    ChartModule,
    ButtonModule,
    SelectDateRangeButton
  ],
  templateUrl: './dashboard-amount-chart.html',
  styleUrl: './dashboard-amount-chart.css',
})
export class DashboardAmountChart implements OnInit, OnDestroy {
    // services
    private readonly pusherService: PusherService = inject(PusherService);
    private readonly dashboardService: DashboardService = inject(DashboardService);

    // vars
    private readonly unsubscribe$: Subject<void> = new Subject<void>();
    protected filter: WritableSignal<ChartFilterType> = signal(CHART_FILTER.week);
    protected selectedDate: WritableSignal<Date> = signal(new Date());
    protected data: WritableSignal<number[]> = signal([]);
    protected chartData: Signal<any> = computed(() => {
        const data: number[] = this.data();
        const labels: string[] = this.getChartLabels();
        const documentStyle = getComputedStyle(document.documentElement);

        return {
            labels,
            datasets: [
                {
                    data,
                    label: 'Frais de livraison',
                    backgroundColor: documentStyle.getPropertyValue('--p-blue-300'),
                    borderColor: documentStyle.getPropertyValue('--p-blue-300'),
                    pointBackgroundColor: '#0dcaf0',
                    pointBorderColor: '#0dcaf0',
                }
            ]
        }
    });
    protected options: Signal<any> = computed(() => {
        const maxValue = Math.max(...this.data(), 0);
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--p-text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
        const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

        return {
            maintainAspectRatio: false,
            aspectRatio: 0.8,
            plugins: {
                legend: {
                display: false
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary,
                        font: {
                            weight: 500
                        }
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
                    beginAtZero: true,
                    suggestedMax: maxValue === 0 ? 50000 : undefined,
                    ticks: {
                        precision: 0,
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        }
    });
    protected isLoading: WritableSignal<boolean> = signal(false);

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
        this.dashboardService.getChartResume({
            filter: this.filter(),
            date: this.selectedDate()
        }).pipe(
            takeUntil(this.unsubscribe$),
            finalize(() => this.isLoading.set(false))
        ).subscribe(response => {
            this.data.set(response);
        });
    }

    private getChartLabels(): string[] {
        switch (this.filter()) {
        case "week":
            return ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
        case "month":
            return ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
        case "year":
            return eachYearOfInterval({
                start: subYears(this.selectedDate(), 4),
                end: this.selectedDate()
            }).map(y => y.getFullYear().toString());
        default:
            return [];
    }
  }
}
