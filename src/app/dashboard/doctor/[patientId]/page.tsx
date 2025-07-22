
"use client";

import { useParams } from 'next/navigation';
import { patients, users } from "@/lib/mock-data";
import { PatientOverview } from "@/components/dashboard/patient-overview";
import { HealthVitals } from "@/components/dashboard/health-vitals";
import { MedicationSuggester } from "@/components/dashboard/medication-suggester";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, HeartHandshake, Mail, Phone, User, UserCog, UserPlus, Users } from 'lucide-react';
import { MedicationPrescriber } from "@/components/dashboard/medication-prescriber";
import { ChatPanel } from "@/components/dashboard/chat-panel";
import { useAuth } from "@/hooks/use-auth";
import type { CaretakerDetails, Patient } from '@/lib/types';
import * as React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function DoctorPatientDetailPage() {
  const params = useParams();
  const patientId = Array.isArray(params.patientId) ? params.patientId[0] : params.patientId;
  const { user, assignCaretakerToPatient } = useAuth();
  
  // Use state to manage patient data so it can be updated after assigning a caretaker
  const [patient, setPatient] = React.useState<Patient | undefined>(() => patients.find((p) => p.id === patientId));
  const [isAssignDialogOpen, setIsAssignDialogOpen] = React.useState(false);
  const [selectedCaretaker, setSelectedCaretaker] = React.useState<string | null>(null);

  const { toast } = useToast();

  React.useEffect(() => {
    // This effect can be used to re-fetch patient data if it changes in a real app
    // For now, we just ensure the initial state is set.
    const updatedPatient = patients.find((p) => p.id === patientId);
    setPatient(updatedPatient);
  }, [patientId]);


  if (!patient) {
    return (
      <div className="container mx-auto py-10 text-center">
        Patient not found.
      </div>
    );
  }

  const caretaker = users.find(u => u.id === patient.caretakerId);
  const caretakerDetails = caretaker?.details as CaretakerDetails | undefined;
  
  const availableCaretakers = users.filter(
    (u) =>
      u.role === "caretaker" &&
      !patients.some((p) => p.caretakerId === u.id)
  );

  const handleAssignCaretaker = () => {
    if (selectedCaretaker) {
        assignCaretakerToPatient(patient.id, selectedCaretaker);
        const updatedPatient = { ...patient, caretakerId: selectedCaretaker };
        setPatient(updatedPatient);
        toast({
            title: "Caretaker Assigned",
            description: "The new caretaker has been assigned to the patient.",
        });
        setIsAssignDialogOpen(false);
        setSelectedCaretaker(null);
    }
  };

  const healthRecordsString = `
    Age: ${patient.age}
    Gender: ${patient.gender}
    Medical History: ${patient.medicalHistory.join(", ")}
    Current Medications: ${patient.currentMedications.join(", ")}
  `.trim();
  
  const reportedProblemsString = patient.problemReports.map(p => `- ${p.problem}`).join('\n');

  return (
    <div className="container mx-auto py-10">
       <Button variant="ghost" asChild className="mb-4">
        <Link href="/dashboard/doctor">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Patients
        </Link>
      </Button>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1 space-y-8">
          <PatientOverview patient={patient} />
          
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <HeartHandshake className="h-5 w-5 text-primary" />
                    Assigned Caretaker
                  </CardTitle>
                   <Button variant="outline" size="sm" onClick={() => setIsAssignDialogOpen(true)}>
                      <UserPlus className="mr-2 h-4 w-4"/>
                      {caretaker ? 'Change' : 'Assign'}
                    </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {caretaker && caretakerDetails ? (
                    <div className="space-y-4">
                       <InfoItem icon={User} label="Name" value={caretaker.name} />
                       <InfoItem icon={Mail} label="Email" value={caretaker.email} />
                       <InfoItem icon={Phone} label="Phone" value={caretakerDetails.phone} />
                       <InfoItem icon={UserCog} label="Relationship" value={caretakerDetails.relationship} />
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground p-4 text-center">No caretaker assigned.</p>
                )}
              </CardContent>
            </Card>
          
           <ChatPanel 
            patientId={patient.id} 
            currentUser={user}
            conversation={patient.conversation}
          />
        </div>
        <div className="space-y-8 md:col-span-2">
          <HealthVitals vitalsHistory={patient.vitalsHistory} />
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Problems</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {patient.problemReports.map((report) => (
                  <li key={report.id} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm">
                        {report.reportedBy}
                      </p>
                      <div className="flex items-center gap-2">
                         {report.status === "new" && <Badge variant="destructive">New</Badge>}
                        <p className="text-xs text-muted-foreground">{report.date}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">{report.problem}</p>
                    <Separator className="pt-2"/>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          <MedicationPrescriber patientId={patient.id} />

          <MedicationSuggester 
            patientHealthRecords={healthRecordsString} 
            reportedProblems={reportedProblemsString} 
          />
        </div>
      </div>

       <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign a New Caretaker</DialogTitle>
            <DialogDescription>
              Select an available caretaker to assign to {patient.name}. This will replace the current caretaker if one is assigned.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select onValueChange={setSelectedCaretaker}>
              <SelectTrigger>
                <SelectValue placeholder="Select an available caretaker" />
              </SelectTrigger>
              <SelectContent>
                {availableCaretakers.length > 0 ? (
                  availableCaretakers.map(ct => (
                    <SelectItem key={ct.id} value={ct.id}>{ct.name}</SelectItem>
                  ))
                ) : (
                  <SelectItem value="none" disabled>No available caretakers</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleAssignCaretaker} disabled={!selectedCaretaker}>Assign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}


function InfoItem({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value?: string }) {
    return (
        <div className="flex items-start gap-3">
            <Icon className="h-4 w-4 text-muted-foreground mt-1" />
            <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-medium text-sm">{value || 'N/A'}</p>
            </div>
        </div>
    )
}
