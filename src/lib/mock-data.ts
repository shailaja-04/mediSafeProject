import type { User, Patient, Notification } from "./types";

export const users: User[] = [
  {
    id: "user-doc-1",
    name: "Dr. Evelyn Reed",
    email: "evelyn.reed@medisafe.com",
    password: "password123",
    role: "doctor",
    avatar: "/avatars/doctor-1.png",
  },
  {
    id: "user-pat-1",
    name: "Arthur Morgan",
    email: "arthur.morgan@email.com",
    password: "password123",
    role: "patient",
    avatar: "/avatars/patient-1.png",
  },
  {
    id: "user-care-1",
    name: "John Marston",
    email: "john.marston@email.com",
    password: "password123",
    role: "caretaker",
    avatar: "/avatars/caretaker-1.png",
  },
];

export const patients: Patient[] = [
  {
    id: "patient-1",
    name: "Arthur Morgan",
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
  },
  {
    id: "patient-2",
    name: "Sadie Adler",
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
    medicalHistory: ['Asthma (diagnosed childhood)'],
    currentMedications: ['Albuterol Inhaler (as needed)'],
    problemReports: [
        { id: 'pr-3', reportedBy: 'Sadie Adler', date: '5 hours ago', problem: 'Shortness of breath after a short walk.', status: 'new' },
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
