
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

const generateVitalHistory = (points: number, base: number, fluctuation: number) => {
    return Array.from({length: points}, (_, i) => {
        const date = new Date();
        date.setHours(date.getHours() - (points - i));
        return {
            time: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
            value: Math.round(base + (Math.random() - 0.5) * fluctuation),
        };
    });
};

const generateBloodPressureHistory = (points: number, baseSystolic: number, baseDiastolic: number, fluctuation: number) => {
    const systolic = Array.from({length: points}, (_, i) => {
         const date = new Date();
        date.setHours(date.getHours() - (points - i));
        return {
            time: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
            value: Math.round(baseSystolic + (Math.random() - 0.5) * fluctuation),
        };
    });
     const diastolic = Array.from({length: points}, (_, i) => {
        const date = new Date();
        date.setHours(date.getHours() - (points - i));
        return {
            time: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
            value: Math.round(baseDiastolic + (Math.random() - 0.5) * fluctuation),
        };
    });
    return { systolic, diastolic };
};


export const patients: Patient[] = [
   {
    id: "patient-1",
    name: "John Doe",
    email: "john.doe@example.com",
    age: 65,
    gender: "Male",
    avatar: "https://placehold.co/100x100.png",
    vitals: [],
    medicalHistory: ["Hypertension", "Type 2 Diabetes"],
    currentMedications: ["Lisinopril 10mg", "Metformin 500mg"],
    problemReports: [
      { id: "pr-1", reportedBy: "John Doe", date: "2024-07-21", problem: "Feeling dizzy in the mornings.", status: 'new' },
    ],
    prescriptions: [],
    conversation: [],
    doctorId: "user-doc-1",
    vitalsHistory: {
        heartRate: generateVitalHistory(24, 75, 10),
        bloodPressureSystolic: generateBloodPressureHistory(24, 130, 80, 15).systolic,
        bloodPressureDiastolic: generateBloodPressureHistory(24, 130, 80, 10).diastolic,
        bloodGlucose: generateVitalHistory(24, 140, 40),
        oxygenSaturation: generateVitalHistory(24, 98, 2),
        ecg: generateWaveform(200, 1.5, 0.1),
        eeg: generateWaveform(200, 20, 0.05),
        ppg: generateWaveform(200, 5, 0.1),
    },
  },
];

export const notifications: Notification[] = [
    
];
