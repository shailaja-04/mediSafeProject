export type UserRole = "doctor" | "patient" | "caretaker";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  password?: string; // Should be a hash in a real app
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

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  avatar: string;
  vitals: HealthVital[];
  medicalHistory: string[];
  currentMedications: string[];
  problemReports: ProblemReport[];
  caretakerId?: string;
  doctorId: string;
}
