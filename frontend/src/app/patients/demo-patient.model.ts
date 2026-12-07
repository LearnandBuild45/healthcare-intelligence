export interface DemoVisit {
  date: string;
  title: string;
  note: string;
}

export interface DemoPatient {
  id: string;
  name: string;
  age: number;
  sex: string;
  city: string;
  lastVisit: string;
  visitCount: number;
  bloodPressure: string;
  heartRate: number;
  bmi: number;
  timeline: DemoVisit[];
}
