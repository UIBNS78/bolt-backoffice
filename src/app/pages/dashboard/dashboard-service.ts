import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PackageStats } from './types/package-stats';
import { Observable } from 'rxjs';
import { environment } from 'environments/environment';
import { format } from 'date-fns';
import { TopOwner } from './types/top-owner';
import { DmPerformance } from './types/dm-performance';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  // services
  private readonly http: HttpClient = inject(HttpClient);

  getPackageStats(date: Date): Observable<PackageStats[]> {
    const params = new HttpParams({
      fromObject: {
        date: format(date, 'yyyy-MM-dd')
      }
    });
    
    return this.http.get<PackageStats[]>(`${environment.apiURL}/dashboard/package-stats`, { params });
  }

  getTopOwners(): Observable<TopOwner[]> {
    return this.http.get<TopOwner[]>(`${environment.apiURL}/dashboard/top-owners`);
  }

  getDmPerformance(date: Date): Observable<DmPerformance[]> {
    const params = new HttpParams({
      fromObject: {
        date: format(date, 'yyyy-MM-dd')
      }
    });

    return this.http.get<DmPerformance[]>(`${environment.apiURL}/dashboard/dm-performance`, { params });
  }
}
