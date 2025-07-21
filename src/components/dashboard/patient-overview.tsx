import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Patient } from "@/lib/types";

export function PatientOverview({ patient }: { patient: Patient }) {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage data-ai-hint="person" src={patient.avatar} alt={patient.name} />
          <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle>{patient.name}</CardTitle>
        <CardDescription>
          {patient.age} years old, {patient.gender}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-sm mb-2">Medical History</h4>
          <Separator />
          <ul className="space-y-1 pt-2 text-sm text-muted-foreground">
            {patient.medicalHistory.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-2">Current Medications</h4>
          <Separator />
           <div className="flex flex-wrap gap-2 pt-2">
            {patient.currentMedications.map((med, index) => (
              <Badge key={index} variant="secondary">{med}</Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
