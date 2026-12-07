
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
import type { User, CaretakerDetails, DoctorDetails } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HeartHandshake, Mail, Phone, Stethoscope, User as UserIcon, UserCog } from "lucide-react";
import { Separator } from "@/components/ui/separator";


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
  const doctorDetails = assignedDoctor?.details as DoctorDetails | undefined;
  const assignedCaretaker = users.find(u => u.id === patient.caretakerId);
  const caretakerDetails = assignedCaretaker?.details as CaretakerDetails | undefined;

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
            <Card>
                <CardHeader>
                    <CardTitle>My Care Team</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {assignedDoctor && (
                        <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-3">
                                <Stethoscope className="h-5 w-5 text-primary" />
                                Assigned Doctor
                            </h3>
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={assignedDoctor.avatar} />
                                    <AvatarFallback>{assignedDoctor.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{assignedDoctor.name}</p>
                                    <p className="text-sm text-muted-foreground">{doctorDetails?.education}</p>
                                </div>
                            </div>
                        </div>
                    )}
                     <Separator />
                    {assignedCaretaker && caretakerDetails ? (
                         <div>
                            <h3 className="font-semibold flex items-center gap-2 mb-3">
                                <HeartHandshake className="h-5 w-5 text-primary" />
                                Assigned Caretaker
                            </h3>
                            <div className="space-y-3">
                                <InfoItem icon={UserIcon} label="Name" value={assignedCaretaker.name} />
                                <InfoItem icon={Mail} label="Email" value={assignedCaretaker.email} />
                                <InfoItem icon={Phone} label="Phone" value={caretakerDetails.phone} />
                                <InfoItem icon={UserCog} label="Relationship" value={caretakerDetails.relationship} />
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center">No caretaker assigned.</p>
                    )}
                </CardContent>
            </Card>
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


function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value?: string }) {
    return (
        <div className="flex items-center gap-3">
            <Icon className="h-4 w-4 text-muted-foreground" />
            <div className="w-full">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-medium text-sm">{value || 'N/A'}</p>
            </div>
        </div>
    )
}
