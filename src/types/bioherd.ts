export type AppRoute =
  | 'landing'
  | 'dashboard'
  | 'livestock'
  | 'health-profile'
  | 'veterinary'
  | 'vaccinations'
  | 'feeding'
  | 'finance'
  | 'reports'
  | 'settings';

export type Species = 'Cow' | 'Goat' | 'Buffalo' | 'Sheep';
export type Gender = 'Female' | 'Male';
export type HealthStatus = 'Healthy' | 'Attention';
export type VaccineStatus = 'Completed' | 'Due Soon' | 'Scheduled' | 'Overdue';
export type ConsultationType = 'On-Farm Visit' | 'Video Call';

export interface VaccinationRecord {
  id: string;
  vaccine: string;
  dateGiven: string;
  nextDue: string;
  status: VaccineStatus;
  assignedVet?: string;
}

export interface MedicalNote {
  id: string;
  title: string;
  date: string;
  vetName: string;
  summary: string;
}

export interface Animal {
  id: string;
  tagId: string;
  name: string;
  species: Species;
  breed: string;
  age: string;
  gender: Gender;
  weightKg: number;
  milkYieldLPerDay: number;
  status: HealthStatus;
  shedLocation: string;
  imageUrl: string;
  vaccinations: VaccinationRecord[];
  medicalNotes: MedicalNote[];
}

export interface Veterinarian {
  id: string;
  name: string;
  credentials: string;
  institution: string;
  district: string;
  districtGroup: string;
  specialization: string;
  specializationGroup: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  feeBdt: number;
  availability: string;
  availabilityTone: 'success' | 'warning';
  modesLabel: string;
  supportsOnFarm: boolean;
  supportsVideo: boolean;
  imageUrl: string;
}

export interface Appointment {
  id: string;
  vetId: string;
  vetName: string;
  feeBdt: number;
  animalId: string;
  animalName: string;
  animalTag: string;
  date: string;
  timeSlot: string;
  type: ConsultationType;
  symptoms: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
  createdAt: string;
}

export interface FinanceEntry {
  id: string;
  date: string;
  type: 'Income' | 'Expense';
  category: string;
  description: string;
  amountBdt: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  highlight?: string;
  timestamp: string;
  kind: 'milk' | 'finance' | 'vet' | 'health';
}

export interface MonthlyMilkPoint {
  month: string;
  liters: number;
}

export interface FarmNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  targetRoute: AppRoute;
  animalId?: string;
}

export interface FarmProfile {
  farmName: string;
  ownerName: string;
  ownerRole: string;
  district: string;
  phone: string;
  email: string;
}
