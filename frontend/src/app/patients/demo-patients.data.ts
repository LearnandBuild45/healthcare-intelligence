import { DemoPatient } from './demo-patient.model';

/**
 * Fictional records for UI development only.
 * Never replace these with real patient data in this public repository.
 */
export const DEMO_PATIENTS: DemoPatient[] = [
  {
    id: 'HCI-DEMO-0001',
    name: 'Ananya Rao',
    age: 29,
    sex: 'Female',
    city: 'Sample City',
    lastVisit: '21 Nov 2026',
    visitCount: 3,
    bloodPressure: '118/76',
    heartRate: 72,
    bmi: 22.4,
    timeline: [
      { date: '21 Nov 2026', title: 'Routine health review', note: 'Synthetic demonstration entry. No clinical advice generated.' },
      { date: '18 Aug 2026', title: 'Vitals recorded', note: 'Sample measurements for interface testing only.' },
      { date: '12 Mar 2026', title: 'Profile created', note: 'Fictional onboarding event.' }
    ]
  },
  {
    id: 'HCI-DEMO-0002',
    name: 'Rohan Das',
    age: 46,
    sex: 'Male',
    city: 'Sample City',
    lastVisit: '16 Nov 2026',
    visitCount: 2,
    bloodPressure: '126/82',
    heartRate: 78,
    bmi: 26.1,
    timeline: [
      { date: '16 Nov 2026', title: 'Routine health review', note: 'Synthetic demonstration entry. No clinical advice generated.' },
      { date: '04 Jun 2026', title: 'Profile created', note: 'Fictional onboarding event.' }
    ]
  },
  {
    id: 'HCI-DEMO-0003',
    name: 'Meera Iyer',
    age: 38,
    sex: 'Female',
    city: 'Sample City',
    lastVisit: '08 Nov 2026',
    visitCount: 4,
    bloodPressure: '116/74',
    heartRate: 70,
    bmi: 23.2,
    timeline: [
      { date: '08 Nov 2026', title: 'Routine health review', note: 'Synthetic demonstration entry. No clinical advice generated.' },
      { date: '19 Jul 2026', title: 'Vitals recorded', note: 'Sample measurements for interface testing only.' },
      { date: '11 Apr 2026', title: 'Follow-up entry', note: 'Fictional timeline item.' },
      { date: '09 Jan 2026', title: 'Profile created', note: 'Fictional onboarding event.' }
    ]
  },
  {
    id: 'HCI-DEMO-0004',
    name: 'Kabir Nair',
    age: 54,
    sex: 'Male',
    city: 'Sample City',
    lastVisit: '02 Nov 2026',
    visitCount: 2,
    bloodPressure: '130/84',
    heartRate: 80,
    bmi: 27.3,
    timeline: [
      { date: '02 Nov 2026', title: 'Routine health review', note: 'Synthetic demonstration entry. No clinical advice generated.' },
      { date: '17 May 2026', title: 'Profile created', note: 'Fictional onboarding event.' }
    ]
  }
];
