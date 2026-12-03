import { Component, computed, inject, OnInit, signal } from '@angular/core';

import { HealthApiService } from './core/health-api.service';
import { AdminDashboardComponent } from './admin/admin-dashboard';
import { PatientDirectoryComponent } from './patients/patient-directory';
import { environment } from '../environments/environment';

type ApiStatus = 'checking' | 'online' | 'offline' | 'not-configured';
type WorkspaceView = 'clinical' | 'admin';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PatientDirectoryComponent, AdminDashboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly healthApi = inject(HealthApiService);

  readonly activeView = signal<WorkspaceView>('clinical');
  readonly apiStatus = signal<ApiStatus>('checking');
  readonly apiStatusText = computed(() => {
    switch (this.apiStatus()) {
      case 'online': return 'Backend connected';
      case 'offline': return 'Backend unavailable';
      case 'not-configured': return 'Backend not configured';
      default: return 'Checking backend';
    }
  });

  ngOnInit(): void {
    this.checkApi();
  }

  setView(view: WorkspaceView): void {
    this.activeView.set(view);
  }

  checkApi(): void {
    if (!environment.apiBaseUrl) {
      this.apiStatus.set('not-configured');
      return;
    }

    this.apiStatus.set('checking');
    this.healthApi.checkHealth().subscribe({
      next: (response) => this.apiStatus.set(response.status === 'UP' ? 'online' : 'offline'),
      error: () => this.apiStatus.set('offline')
    });
  }
}
