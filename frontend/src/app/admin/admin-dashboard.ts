import { Component, computed, signal } from '@angular/core';

type AdminRole = 'Administrator' | 'Doctor' | 'Reception' | 'Nurse';
type AccountStatus = 'Active' | 'Pending' | 'Suspended';
type AdminSection = 'overview' | 'users' | 'audit';

interface DemoAccount {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AccountStatus;
  lastActive: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboardComponent {
  readonly section = signal<AdminSection>('overview');
  readonly searchTerm = signal('');
  readonly roleFilter = signal<'All roles' | AdminRole>('All roles');

  readonly accounts = signal<DemoAccount[]>([
    { id: 'USR-DEMO-001', name: 'Aarav Mehta', email: 'aarav.mehta@example.test', role: 'Administrator', status: 'Active', lastActive: 'Today, 10:42 AM' },
    { id: 'USR-DEMO-002', name: 'Dr. Ananya Rao', email: 'ananya.rao@example.test', role: 'Doctor', status: 'Active', lastActive: 'Today, 09:18 AM' },
    { id: 'USR-DEMO-003', name: 'Kiran Nair', email: 'kiran.nair@example.test', role: 'Reception', status: 'Pending', lastActive: 'Not signed in' },
    { id: 'USR-DEMO-004', name: 'Dr. Rohan Iyer', email: 'rohan.iyer@example.test', role: 'Doctor', status: 'Suspended', lastActive: 'Nov 28, 2026' },
    { id: 'USR-DEMO-005', name: 'Meera Das', email: 'meera.das@example.test', role: 'Nurse', status: 'Active', lastActive: 'Yesterday, 04:05 PM' }
  ]);

  readonly filteredAccounts = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase();
    const role = this.roleFilter();
    return this.accounts().filter((account) => {
      const matchesQuery = !query
        || account.name.toLocaleLowerCase().includes(query)
        || account.email.toLocaleLowerCase().includes(query)
        || account.id.toLocaleLowerCase().includes(query);
      return matchesQuery && (role === 'All roles' || account.role === role);
    });
  });

  readonly activeCount = computed(() => this.accounts().filter((account) => account.status === 'Active').length);
  readonly pendingCount = computed(() => this.accounts().filter((account) => account.status === 'Pending').length);

  setSearch(event: Event): void {
    if (event.target instanceof HTMLInputElement) this.searchTerm.set(event.target.value);
  }

  setRoleFilter(event: Event): void {
    if (event.target instanceof HTMLSelectElement) {
      this.roleFilter.set(event.target.value as 'All roles' | AdminRole);
    }
  }

  setSection(section: AdminSection): void {
    this.section.set(section);
  }

  toggleDemoStatus(accountId: string): void {
    this.accounts.update((accounts) => accounts.map((account) => {
      if (account.id !== accountId) return account;
      const status: AccountStatus = account.status === 'Active' ? 'Suspended' : 'Active';
      return { ...account, status };
    }));
  }
}
