import { Component } from '@angular/core';
import { DashboardAmountChart } from './components/dashboard-amount-chart/dashboard-amount-chart';
import { DashboardPackageStatus } from './components/dashboard-package-status/dashboard-package-status';
import { DashboardTopOwner } from './components/dashboard-top-owner/dashboard-top-owner';
import { DashboardDeliveryMenPerf } from './components/dashboard-delivery-men-perf/dashboard-delivery-men-perf';
import { DashboardUsersCount } from './components/dashboard-users-count/dashboard-users-count';
import { DashboardDeliveryStats } from './components/dashboard-deliveries-resume/dashboard-delivery-stats';

@Component({
  selector: 'app-dashboard',
  imports: [
    DashboardAmountChart,
    DashboardDeliveryStats,
    DashboardPackageStatus,
    DashboardTopOwner,
    DashboardUsersCount,
    DashboardDeliveryMenPerf
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {}
