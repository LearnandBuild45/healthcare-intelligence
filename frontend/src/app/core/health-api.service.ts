import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

export interface ApiHealth {
  status: string;
  service: string;
  timestamp: string;
}

@Injectable({ providedIn: 'root' })
export class HealthApiService {
  private readonly http = inject(HttpClient);

  checkHealth(): Observable<ApiHealth> {
    return this.http.get<ApiHealth>(environment.apiBaseUrl + '/api/v1/health');
  }
}
