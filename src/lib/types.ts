
export type UserRole = "doctor" | "patient" | "caretaker";
export type Gender = "Male" | "Female" | "Other";

export interface DoctorDetails {
  education: string;
  hospital: string;
  availability: string;
  phone: string;
}

export interface PatientDetails {
  phone: string;
}

export interface CaretakerDetails {
  relationship: string;
  phone: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  password?: string; // Should be a hash in a real app
  gender?: Gender;
  details?: DoctorDetails | CaretakerDetails | PatientDetails;
}

export interface HealthVital {
  label: string;
  value: string;
  unit: string;
  trend: "up" | "down" | "stable";
}

export interface ProblemReport {
  id: string;
  reportedBy: string;
  date: string;
  problem: string;
  status: "new" | "viewed";
}

export interface Notification {
  id: string;
  date: string;
  message: string;
  read: boolean;
}

export interface VitalHistoryDataPoint {
  time: string; // e.g., "10:00 AM" or a timestamp for waveforms
  value: number;
}

export interface VitalHistory {
  heartRate: VitalHistoryDataPoint[];
  bloodPressureSystolic: VitalHistoryDataPoint[];
  bloodPressureDiastolic: VitalHistoryDataPoint[];
  bloodGlucose: VitalHistoryDataPoint[];
  oxygenSaturation: VitalHistoryDataPoint[];
  ecg: VitalHistoryDataPoint[];
  eeg: VitalHistoryDataPoint[];
  ppg: VitalHistoryDataPoint[];
}

export interface Prescription {
  id: string;
  date: string;
  medication: string;
  notes: string;
  prescribedBy: string;
}

export interface Message {
  id: string;
  senderId: string;
  timestamp: string;
  text: string;
  read: boolean;
}

export interface Patient {
  id:string;
  name: string;
  email?: string;
  age: number;
  gender: Gender;
  avatar: string;
  vitals: HealthVital[];
  vitalsHistory?: VitalHistory;
  medicalHistory: string[];
  currentMedications: string[];
  problemReports: ProblemReport[];
  prescriptions: Prescription[];
  conversation: Message[];
  caretakerId?: string | undefined;
  doctorId: string;
}
