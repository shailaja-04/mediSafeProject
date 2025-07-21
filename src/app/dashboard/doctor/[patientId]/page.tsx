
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
import { ArrowLeft, HeartHandshake, Mail, Phone } from 'lucide-react';
import { MedicationPrescriber } from "@/components/dashboard/medication-prescriber";
import { ChatPanel } from "@/components/dashboard/chat-panel";
import { useAuth } from "@/hooks/use-auth";
import type { CaretakerDetails } from '@/lib/types';

export default function DoctorPatientDetailPage() {
  const params = useParams();
  const patientId = Array.isArray(params.patientId) ? params.patientId[0] : params.patientId;
  const { user } = useAuth();
  const patient = patients.find((p) => p.id === patientId);

  if (!patient) {
    return (
      <div className="container mx-auto py-10 text-center">
        Patient not found.
      </div>
    );
  }

  const caretaker = users.find(u => u.id === patient.caretakerId);
  const caretakerDetails = caretaker?.details as CaretakerDetails | undefined;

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
          {caretaker && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <HeartHandshake className="h-5 w-5 text-primary" />
                  Assigned Caretaker
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="font-semibold">{caretaker.name}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>{caretaker.email}</span>
                </div>
                 {caretakerDetails?.phone && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        <span>{caretakerDetails.phone}</span>
                    </div>
                )}
              </CardContent>
            </Card>
          )}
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
    </div>
  );
}
