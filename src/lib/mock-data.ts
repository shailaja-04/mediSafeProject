import type { User, Patient, Notification, VitalHistory, Prescription, Message } from "./types";

export const users: User[] = [
  {
    id: "user-doc-1",
    name: "Dr. Evelyn Reed",
    email: "evelyn.reed@medisafe.com",
    password: "password123",
    role: "doctor",
    avatar: "/avatars/doctor-1.png",
    gender: "Female",
    details: {
        education: "MD, Stanford University School of Medicine",
        hospital: "General Hospital",
        availability: "Mon-Fri, 9 AM - 5 PM",
    }
  },
  {
    id: "user-pat-1",
    name: "Arthur Morgan",
    email: "arthur.morgan@email.com",
    password: "password123",
    role: "patient",
    gender: "Male",
    avatar: "/avatars/patient-1.png",
  },
  {
    id: "user-care-1",
    name: "John Marston",
    email: "john.marston@email.com",
    password: "password123",
    role: "caretaker",
    gender: "Male",
    avatar: "/avatars/caretaker-1.png",
    details: {
      relationship: "Friend",
      phone: "555-0101"
    }
  },
];

// Helper function to generate waveform data
const generateWaveform = (points: number, amplitude: number, frequency: number) => {
  return Array.from({ length: points }, (_, i) => ({
    time: `${(i * (1000 / points)).toFixed(0)}ms`,
    value: Math.sin(i * frequency) * amplitude + amplitude * 1.1,
  }));
};

const arthurMorganVitalsHistory: VitalHistory = {
  heartRate: [
    { time: '12 AM', value: 72 }, { time: '3 AM', value: 70 },
    { time: '6 AM', value: 75 }, { time: '9 AM', value: 78 },
    { time: '12 PM', value: 80 }, { time: '3 PM', value: 77 },
    { time: '6 PM', value: 75 },
  ],
  bloodPressureSystolic: [
    { time: '12 AM', value: 128 }, { time: '3 AM', value: 125 },
    { time: '6 AM', value: 130 }, { time: '9 AM', value: 132 },
    { time: '12 PM', value: 135 }, { time: '3 PM', value: 133 },
    { time: '6 PM', value: 130 },
  ],
  bloodPressureDiastolic: [
    { time: '12 AM', value: 82 }, { time: '3 AM', value: 80 },
    { time: '6 AM', value: 85 }, { time: '9 AM', value: 86 },
    { time: '12 PM', value: 88 }, { time: '3 PM', value: 87 },
    { time: '6 PM', value: 85 },
  ],
  bloodGlucose: [
    { time: '12 AM', value: 105 }, { time: '3 AM', value: 102 },
    { time: '6 AM', value: 110 }, { time: '9 AM', value: 115 },
    { time: '12 PM', value: 120 }, { time: '3 PM', value: 112 },
    { time: '6 PM', value: 110 },
  ],
  oxygenSaturation: [
    { time: '12 AM', value: 98 }, { time: '3 AM', value: 98 },
    { time: '6 AM', value: 97 }, { time: '9 AM', value: 98 },
    { time: '12 PM', value: 99 }, { time: '3 PM', value: 98 },
    { time: '6 PM', value: 98 },
  ],
  ecg: generateWaveform(100, 1, 0.2), // 100 points, amplitude 1, freq 0.2
  eeg: generateWaveform(100, 30, 0.5), // Different parameters for variety
  ppg: generateWaveform(100, 5, 0.2),
};

const sadieAdlerVitalsHistory: VitalHistory = {
  heartRate: [
    { time: '12 AM', value: 65 }, { time: '3 AM', value: 64 },
    { time: '6 AM', value: 66 }, { time: '9 AM', value: 68 },
    { time: '12 PM', value: 70 }, { time: '3 PM', value: 69 },
    { time: '6 PM', value: 68 },
  ],
  bloodPressureSystolic: [
    { time: '12 AM', value: 118 }, { time: '3 AM', value: 117 },
    { time: '6 AM', value: 119 }, { time: '9 AM', value: 120 },
    { time: '12 PM', value: 122 }, { time: '3 PM', value: 121 },
    { time: '6 PM', value: 120 },
  ],
  bloodPressureDiastolic: [
    { time: '12 AM', value: 76 }, { time: '3 AM', value: 75 },
    { time: '6 AM', value: 77 }, { time: '9 AM', value: 78 },
    { time: '12 PM', value: 80 }, { time: '3 PM', value: 79 },
    { time: '6 PM', value: 78 },
  ],
  bloodGlucose: [
    { time: '12 AM', value: 92 }, { time: '3 AM', value: 90 },
    { time: '6 AM', value: 94 }, { time: '9 AM', value: 96 },
    { time: '12 PM', value: 100 }, { time: '3 PM', value: 97 },
    { time: '6 PM', value: 95 },
  ],
  oxygenSaturation: [
    { time: '12 AM', value: 99 }, { time: '3 AM', value: 99 },
    { time: '6 AM', value: 98 }, { time: '9 AM', value: 99 },
    { time: '12 PM', value: 99 }, { time: '3 PM', value: 99 },
    { time: '6 PM', value: 99 },
  ],
  ecg: generateWaveform(100, 1.2, 0.25),
  eeg: generateWaveform(100, 25, 0.6),
  ppg: generateWaveform(100, 6, 0.25),
};

const arthurMorganConversation: Message[] = [
    {
        id: 'msg-1',
        senderId: 'user-doc-1',
        timestamp: '2024-07-30T10:00:00Z',
        text: "Hello Arthur and John, I've seen the latest report about the cough. I've prescribed Amoxicillin. Please make sure he takes it as directed.",
        read: true,
    },
    {
        id: 'msg-2',
        senderId: 'user-care-1',
        timestamp: '2024-07-30T10:05:00Z',
        text: "Thanks, Dr. Reed. I'll pick it up from the pharmacy this afternoon. How is he doing otherwise?",
        read: false,
    },
    {
        id: 'msg-3',
        senderId: 'user-pat-1',
        timestamp: '2024-07-30T10:10:00Z',
        text: "I'm feeling a bit better today, thank you both. Just a little tired.",
        read: false,
    },
     {
        id: 'msg-4',
        senderId: 'user-doc-1',
        timestamp: '2024-07-30T10:15:00Z',
        text: "That's good to hear, Arthur. Rest up, and John, please keep an eye on his temperature.",
        read: true,
    },
];

export const patients: Patient[] = [
  {
    id: "patient-1",
    name: "Arthur Morgan",
    email: "arthur.morgan@email.com",
    age: 68,
    gender: "Male",
    avatar: "https://placehold.co/100x100.png",
    doctorId: "user-doc-1",
    caretakerId: "user-care-1",
    vitals: [
      {
        label: "Heart Rate",
        value: "75",
        unit: "bpm",
        trend: "stable",
      },
      {
        label: "Blood Pressure",
        value: "130/85",
        unit: "mmHg",
        trend: "up",
      },
      {
        label: "Blood Glucose",
        value: "110",
        unit: "mg/dL",
        trend: "stable",
      },
      {
        label: "Oxygen Sat.",
        value: "98",
        unit: "%",
        trend: "stable",
      },
    ],
    vitalsHistory: arthurMorganVitalsHistory,
    medicalHistory: ["Hypertension (diagnosed 2015)", "Type 2 Diabetes (diagnosed 2018)"],
    currentMedications: ["Lisinopril 10mg", "Metformin 500mg"],
    problemReports: [
      {
        id: "pr-1",
        reportedBy: "Arthur Morgan",
        date: "2 days ago",
        problem: "Feeling occasional dizziness, especially when standing up too quickly.",
        status: "viewed",
      },
      {
        id: "pr-2",
        reportedBy: "John Marston (Caretaker)",
        date: "1 day ago",
        problem: "He seems more tired than usual and has a slight cough.",
        status: "new",
      },
    ],
    prescriptions: [
      {
        id: 'presc-1',
        date: '1 day ago',
        medication: 'Amoxicillin 500mg',
        notes: 'Take one tablet every 8 hours for 7 days for cough.',
        prescribedBy: 'Dr. Evelyn Reed'
      }
    ],
    conversation: arthurMorganConversation,
  },
  {
    id: "patient-2",
    name: "Sadie Adler",
    email: "sadie.adler@email.com",
    age: 55,
    gender: "Female",
    avatar: "https://placehold.co/100x100.png",
    doctorId: "user-doc-1",
    vitals: [
        { label: 'Heart Rate', value: '68', unit: 'bpm', trend: 'stable' },
        { label: 'Blood Pressure', value: '120/78', unit: 'mmHg', trend: 'stable' },
        { label: 'Blood Glucose', value: '95', unit: 'mg/dL', trend: 'stable' },
        { label: 'Oxygen Sat.', value: '99', unit: '%', trend: 'stable' },
    ],
    vitalsHistory: sadieAdlerVitalsHistory,
    medicalHistory: ['Asthma (diagnosed childhood)'],
    currentMedications: ['Albuterol Inhaler (as needed)'],
    problemReports: [
        { id: 'pr-3', reportedBy: 'Sadie Adler', date: '5 hours ago', problem: 'Shortness of breath after a short walk.', status: 'new' },
    ],
    prescriptions: [],
    conversation: [
        {
            id: 'msg-sadie-1',
            senderId: 'user-doc-1',
            timestamp: '2024-07-30T14:00:00Z',
            text: 'Hi Sadie, I saw your report about shortness of breath. Please use your Albuterol inhaler and let me know if it helps. If not, we should schedule a check-up.',
            read: true,
        },
        {
            id: 'msg-sadie-2',
            senderId: 'user-pat-sadie-adler', // This ID doesn't exist in users, but for demo purposes.
            timestamp: '2024-07-30T14:05:00Z',
            text: 'I used it and I am feeling much better now. Thank you, doctor!',
            read: false,
        }
    ],
  },
];

export const notifications: Notification[] = [
    {
        id: 'notif-1',
        date: '1 hour ago',
        message: "Arthur's blood pressure is slightly elevated. Please monitor.",
        read: false,
    },
    {
        id: 'notif-2',
        date: '8 hours ago',
        message: 'A new problem was reported for Arthur Morgan.',
        read: false,
    },
    {
        id: 'notif-3',
        date: '1 day ago',
        message: "Reminder: Arthur's check-up appointment is tomorrow at 10 AM.",
        read: true,
    },
];
