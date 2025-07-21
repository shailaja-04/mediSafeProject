"use client";

import * as React from "react";
import { useAuth } from "@/hooks/use-auth";
import { users, patients } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User as UserIcon, Mail, Shield, Edit, Heart, Stethoscope, Briefcase, Clock, Upload, UserCog, Save } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = React.useState(false);
  // In a real app, form state would be managed more robustly (e.g., with react-hook-form)
  const [formData, setFormData] = React.useState(user);
  const { toast } = useToast();

  React.useEffect(() => {
    setFormData(user);
  }, [user]);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name.startsWith('details.')) {
        const detailKey = name.split('.')[1];
        setFormData(prev => ({
            ...prev!,
            details: {
                ...prev!.details!,
                [detailKey]: value,
            }
        }));
    } else {
        setFormData(prev => ({ ...prev!, [name]: value }));
    }
  };

  const handleSaveChanges = () => {
    // In a real app, you would call an API to save the data.
    console.log("Saving data:", formData);
    // Here you would also update the user in your auth context/global state
    toast({
        title: "Profile Updated",
        description: "Your changes have been saved successfully.",
    });
    setIsEditing(false);
  };

  const renderDoctorDetails = () => (
    <>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Professional Information</h3>
        <InfoItem icon={UserIcon} label="Gender" value={user.details?.gender} isEditing={isEditing}>
           <Input name="details.gender" value={formData?.details?.gender} onChange={handleInputChange} />
        </InfoItem>
        <InfoItem icon={Stethoscope} label="Education" value={user.details?.education} isEditing={isEditing}>
            <Input name="details.education" value={formData?.details?.education} onChange={handleInputChange} />
        </InfoItem>
        <InfoItem icon={Briefcase} label="Current Hospital" value={user.details?.hospital} isEditing={isEditing}>
            <Input name="details.hospital" value={formData?.details?.hospital} onChange={handleInputChange} />
        </InfoItem>
        <InfoItem icon={Clock} label="Availability" value={user.details?.availability} isEditing={isEditing}>
            <Input name="details.availability" value={formData?.details?.availability} onChange={handleInputChange} />
        </InfoItem>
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
              <InfoItem icon={UserIcon} label="Full Name" value={user.name} isEditing={isEditing}>
                 <Input name="name" value={formData?.name} onChange={handleInputChange} />
              </InfoItem>
              <InfoItem icon={Mail} label="Email Address" value={user.email} />
              <InfoItem icon={Shield} label="Role">
                <Badge variant="outline" className="capitalize">{user.role}</Badge>
              </InfoItem>
            </div>
            
            {user.role === 'doctor' && renderDoctorDetails()}
            {user.role === 'patient' && renderPatientDetails()}
            {user.role === 'caretaker' && renderCaretakerDetails()}

             <div className="flex justify-end pt-4 border-t mt-6 gap-2">
                {isEditing ? (
                    <>
                        <Button variant="outline" onClick={() => setIsEditing(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSaveChanges}>
                            <Save className="mr-2 h-4 w-4" />
                            Save Changes
                        </Button>
                    </>
                ) : (
                    <Button variant="outline" onClick={() => setIsEditing(true)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Profile
                    </Button>
                )}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value, children, isEditing }: { icon: React.ElementType, label: string, value?: string, children?: React.ReactNode, isEditing?: boolean }) {
    const isEditable = children !== undefined;

    return (
        <div className="flex items-start gap-4 p-3 rounded-md bg-muted/50">
            <Icon className="h-5 w-5 text-muted-foreground mt-1" />
            <div className="w-full">
            <p className="text-sm text-muted-foreground">{label}</p>
            {isEditing && isEditable ? (
                <div className="mt-1">{children}</div>
            ) : value ? (
                <p className="font-medium">{value}</p>
            ) : (
                 !isEditable && children 
            )}
            </div>
        </div>
    )
}