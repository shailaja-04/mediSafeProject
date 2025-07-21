"use client";

import { HealthVitals } from "@/components/dashboard/health-vitals";
import { Prescriptions } from "@/components/dashboard/prescriptions";
import { ProblemReporter } from "@/components/dashboard/problem-reporter";
import { useAuth } from "@/hooks/use-auth";
import { patients } from "@/lib/mock-data";
import { ChatPanel } from "@/components/dashboard/chat-panel";

export default function PatientDashboardPage() {
  const { user } = useAuth();
  // In a real app, you would fetch patient data based on the logged-in user's ID.
  const patient = patients.find((p) => p.name === user?.name);

  if (!patient) {
    return (
      <div className="container mx-auto py-10 text-center">
        Could not load patient data.
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome, {patient.name}
        </h1>
        <p className="text-muted-foreground">
          Here is your current health overview.
        </p>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
         <div className="space-y-8">
            <HealthVitals vitalsHistory={patient.vitalsHistory} />
            <ProblemReporter />
         </div>
         <div className="space-y-8">
            <Prescriptions prescriptions={patient.prescriptions} />
            <ChatPanel 
              patientId={patient.id} 
              currentUser={user}
              conversation={patient.conversation}
            />
         </div>
      </div>
    </div>
  );
}
