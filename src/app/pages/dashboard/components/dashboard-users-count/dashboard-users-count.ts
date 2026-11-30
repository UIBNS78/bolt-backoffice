import { Component, computed, inject, OnDestroy, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { DashboardService } from '../../dashboard-service';
import { finalize, Subject, takeUntil } from 'rxjs';
import { UsersCount, usersCountDefaultValues } from '../../types/users-count';
import { USER_STATE } from '@shared/types/user';
import { TooltipModule } from 'primeng/tooltip';
import { ButtonModule } from 'primeng/button';
import { PopoverModule } from 'primeng/popover';
import { PluralPipe } from '@shared/pipes/plural.pipe';

@Component({
  selector: 'app-dashboard-users-count',
  imports: [
    BadgeModule,
    ButtonModule,
    TooltipModule,
    PopoverModule,
    PluralPipe
  ],
  templateUrl: './dashboard-users-count.html',
  styleUrl: './dashboard-users-count.css',
})
export class DashboardUsersCount implements OnInit, OnDestroy {
  // services
  private readonly dashboardService = inject(DashboardService);

  // vars
  private readonly unsubscribe$: Subject<void> = new Subject<void>();
  protected data: WritableSignal<UsersCount> = signal(usersCountDefaultValues);
  protected isLoading: WritableSignal<boolean> = signal(false);

  ngOnInit(): void {
    this.isLoading.set(true);
    this.loadData();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  private loadData(): void {
    this.dashboardService.getUsersCount().pipe(
      takeUntil(this.unsubscribe$),
      finalize(() => this.isLoading.set(false))
    ).subscribe(response => {
      this.data.set(response);
    });
  }
}
