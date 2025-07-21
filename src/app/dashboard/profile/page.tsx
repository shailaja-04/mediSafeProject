"use client";

import { useAuth } from "@/hooks/use-auth";
import { users, patients } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User as UserIcon, Mail, Shield, Edit, Heart, Stethoscope, Briefcase, Clock, Upload, UserCog } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return null; // Or a loading state
  }
  
  const patientData = user.role === 'patient' 
    ? patients.find(p => p.email === user.email) 
    : user.role === 'caretaker' 
    ? patients.find(p => p.caretakerId === user.id) 
    : null;
    
  const assignedDoctor = patientData ? users.find(u => u.id === patientData.doctorId) : null;
  const assignedCaretaker = patientData?.caretakerId ? users.find(u => u.id === patientData.caretakerId) : null;
  const assignedPatient = user.role === 'caretaker' ? patients.find(p => p.caretakerId === user.id) : null;


  const renderDoctorDetails = () => (
    <>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Professional Information</h3>
        <InfoItem icon={UserIcon} label="Gender" value={user.details?.gender} />
        <InfoItem icon={Stethoscope} label="Education" value={user.details?.education} />
        <InfoItem icon={Briefcase} label="Current Hospital" value={user.details?.hospital} />
        <InfoItem icon={Clock} label="Availability" value={user.details?.availability} />
      </div>
    </>
  );

  const renderPatientDetails = () => (
     <>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Care Team</h3>
        {assignedDoctor && <InfoItem icon={Stethoscope} label="Assigned Doctor" value={assignedDoctor.name} />}
        {assignedCaretaker && <InfoItem icon={Heart} label="Assigned Caretaker" value={assignedCaretaker.name} />}
      </div>
    </>
  );

  const renderCaretakerDetails = () => (
    <>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Assignment</h3>
        {assignedPatient && <InfoItem icon={UserCog} label="Monitoring" value={assignedPatient.name} />}
      </div>
    </>
  );

  return (
    <div className="container mx-auto py-10">
      <div className="max-w-2xl mx-auto">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
        <Card>
          <CardHeader>
            <div className="flex items-start gap-6">
                <div className="relative">
                    <Avatar className="h-24 w-24 border-2 border-primary">
                        <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person" />
                        <AvatarFallback className="text-3xl">
                        {user.name.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                     <Button variant="outline" size="icon" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full" disabled>
                        <Upload className="h-4 w-4" />
                        <span className="sr-only">Upload new picture</span>
                    </Button>
                </div>
              <div className="space-y-1 pt-2">
                <CardTitle className="text-3xl">{user.name}</CardTitle>
                <CardDescription>Your personal account details.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="space-y-4">
              <InfoItem icon={UserIcon} label="Full Name" value={user.name} />
              <InfoItem icon={Mail} label="Email Address" value={user.email} />
              <InfoItem icon={Shield} label="Role">
                <Badge variant="outline" className="capitalize">{user.role}</Badge>
              </InfoItem>
            </div>
            
            {user.role === 'doctor' && renderDoctorDetails()}
            {user.role === 'patient' && renderPatientDetails()}
            {user.role === 'caretaker' && renderCaretakerDetails()}

             <div className="flex justify-end pt-4 border-t mt-6">
                <Button variant="outline" disabled>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                </Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value, children }: { icon: React.ElementType, label: string, value?: string, children?: React.ReactNode }) {
    return (
        <div className="flex items-start gap-4 p-3 rounded-md bg-muted/50">
            <Icon className="h-5 w-5 text-muted-foreground mt-1" />
            <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            {value && <p className="font-medium">{value}</p>}
            {children}
            </div>
        </div>
    )
}
