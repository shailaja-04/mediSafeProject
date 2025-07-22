import type { User, Patient, Notification, VitalHistory, Prescription, Message } from "./types";

export const users: User[] = [
  
];

// Helper function to generate waveform data
const generateWaveform = (points: number, amplitude: number, frequency: number) => {
  return Array.from({ length: points }, (_, i) => ({
    time: `${(i * (1000 / points)).toFixed(0)}ms`,
    value: Math.sin(i * frequency) * amplitude + amplitude * 1.1,
  }));
};

export const patients: Patient[] = [
  
];

export const notifications: Notification[] = [
    
];
