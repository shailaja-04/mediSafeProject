
"use client";

import { useAuth } from "@/hooks/use-auth";
import { patients } from "@/lib/mock-data";
import { PatientOverview } from "@/components/dashboard/patient-overview";
import { HealthVitals } from "@/components/dashboard/health-vitals";
import { ProblemReporter } from "@/components/dashboard/problem-reporter";
import { Prescriptions } from "@/components/dashboard/prescriptions";
import { ChatPanel } from "@/components/dashboard/chat-panel";

export default function CaretakerDashboardPage() {
  const { user } = useAuth();
  // In a real app, fetch the patient assigned to this caretaker
  const patient = patients.find((p) => p.caretakerId === user?.id);

  if (!patient) {
    return (
      <div className="container mx-auto py-10 text-center">
        You are not currently assigned to a patient.
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">
          Caretaker Dashboard
        </h1>
        <p className="text-muted-foreground">
          You are monitoring <span className="font-semibold text-primary">{patient.name}</span>.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Left Column: Patient Details & Prescriptions */}
        <div className="space-y-8 lg:col-span-1">
          <PatientOverview patient={patient} />
          <Prescriptions prescriptions={patient.prescriptions} />
        </div>

        {/* Right Column: Vitals, Chat, and Reporting */}
        <div className="space-y-8 lg:col-span-2">
          <HealthVitals vitalsHistory={patient.vitalsHistory} />
          <ChatPanel 
            patientId={patient.id} 
            currentUser={user}
            conversation={patient.conversation}
          />
          <ProblemReporter />
        </div>
      </div>
    </div>
  );
}
