import { Component, computed, signal } from '@angular/core';

import { DEMO_PATIENTS } from './demo-patients.data';
import { DemoPatient } from './demo-patient.model';

@Component({
  selector: 'app-patient-directory',
  standalone: true,
  templateUrl: './patient-directory.html',
  styleUrl: './patient-directory.css'
})
export class PatientDirectoryComponent {
  readonly patients = DEMO_PATIENTS;
  readonly searchTerm = signal('');
  readonly selectedPatient = signal<DemoPatient>(DEMO_PATIENTS[0]);

  readonly filteredPatients = computed(() => {
    const query = this.searchTerm().trim().toLocaleLowerCase();
    if (!query) {
      return this.patients;
    }

    return this.patients.filter((patient) =>
      patient.name.toLocaleLowerCase().includes(query)
      || patient.id.toLocaleLowerCase().includes(query)
    );
  });

  setSearch(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.searchTerm.set(target.value);
    }
  }

  selectPatient(patient: DemoPatient): void {
    this.selectedPatient.set(patient);
  }

  clearSearch(): void {
    this.searchTerm.set('');
  }
}
