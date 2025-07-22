
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Building, Clock, Mail, Stethoscope } from "lucide-react";
import type { User, DoctorDetails } from "@/lib/types";

interface DoctorProfileProps {
  doctor: User;
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  const details = doctor.details as DoctorDetails;

  return (
    <Card className="border-0 shadow-none">
      <CardHeader className="items-center text-center">
        <Avatar className="h-24 w-24 mb-2 border-2 border-primary">
          <AvatarImage src={doctor.avatar} alt={doctor.name} data-ai-hint="person" />
          <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle>{doctor.name}</CardTitle>
        <CardDescription>{doctor.email}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <InfoRow icon={Stethoscope} label="Specialty" value={details?.education} />
        <InfoRow icon={Building} label="Hospital" value={details?.hospital} />
        <InfoRow icon={Clock} label="Availability" value={details?.availability} />
      </CardContent>
    </Card>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value?: string }) {
  return (
    <div className="flex items-center gap-4 p-2 rounded-md">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="font-semibold">{value || 'Not specified'}</p>
      </div>
    </div>
  )
}
