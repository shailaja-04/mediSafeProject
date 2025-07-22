
"use client";

import * as React from "react";
import { HealthVitals } from "@/components/dashboard/health-vitals";
import { Prescriptions } from "@/components/dashboard/prescriptions";
import { ProblemReporter } from "@/components/dashboard/problem-reporter";
import { useAuth } from "@/hooks/use-auth";
import { patients, users } from "@/lib/mock-data";
import { ChatPanel } from "@/components/dashboard/chat-panel";
import { DoctorList } from "@/components/dashboard/doctor-list";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { User } from "@/lib/types";


export default function PatientDashboardPage() {
  const { user } = useAuth();
  const [selectedDoctor, setSelectedDoctor] = React.useState<User | null>(null);

  // In a real app, you would fetch patient data based on the logged-in user's ID.
  const patient = patients.find((p) => p.email === user?.email);
  const doctors = users.filter(u => u.role === 'doctor');

  if (!patient) {
    return (
      <div className="container mx-auto py-10 text-center">
        Could not load patient data.
      </div>
    );
  }
  
  const handleMessageDoctor = (doctor: User) => {
    setSelectedDoctor(doctor);
  };
  
  const assignedDoctor = users.find(u => u.id === patient.doctorId);
  const assignedCaretaker = users.find(u => u.id === patient.caretakerId);

  const careTeamConversation = [
    ...(assignedDoctor ? [{...assignedDoctor, id: assignedDoctor.id}] : []),
    ...(assignedCaretaker ? [{...assignedCaretaker, id: assignedCaretaker.id}] : []),
  ];

  const existingConversation = patient.conversation.map(message => {
    const sender = users.find(u => u.id === message.senderId);
    return {
        ...message,
        sender: sender || null,
    }
  });


  return (
    <div className="container mx-auto py-10">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">
          {patient.name}'s Dashboard
        </h1>
        <p className="text-muted-foreground">
          Welcome, {patient.name}. Here is your current health overview.
        </p>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
         <div className="space-y-8 md:col-span-2">
             <HealthVitals vitalsHistory={patient.vitalsHistory} />
             <ChatPanel 
              patientId={patient.id} 
              currentUser={user}
              conversation={patient.conversation}
            />
            <ProblemReporter />
         </div>
         <div className="space-y-8 md:col-span-1">
            <Prescriptions prescriptions={patient.prescriptions} />
            <DoctorList doctors={doctors} onMessage={handleMessageDoctor} />
         </div>
      </div>

       <Dialog open={!!selectedDoctor} onOpenChange={(isOpen) => !isOpen && setSelectedDoctor(null)}>
        <DialogContent className="sm:max-w-[600px] h-[700px] flex flex-col">
          <DialogHeader>
            <DialogTitle>Chat with {selectedDoctor?.name}</DialogTitle>
            <DialogDescription>
              Start a new conversation with your selected doctor.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-grow">
             <ChatPanel 
                patientId={patient.id} 
                currentUser={user}
                // In a real app, you'd fetch or start a new conversation thread here
                conversation={[]} 
              />
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
