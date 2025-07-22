

"use client";

import * as React from "react";
import { useAuth } from "@/hooks/use-auth";
import { users, patients } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User as UserIcon, Mail, Shield, Edit, Heart, Stethoscope, Briefcase, Clock, Upload, UserCog, Save, Trash2, BookHeart, Pill, Phone, Building } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import type { User, Patient, DoctorDetails, CaretakerDetails, Gender, PatientDetails } from "@/lib/types";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ProfilePage() {
  const { user, updateUser, updatePatient } = useAuth();
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState<User | null>(null);
  const [patientFormData, setPatientFormData] = React.useState<Patient | null>(null);
  const [caretakerFormData, setCaretakerFormData] = React.useState<User | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  React.useEffect(() => {
    if (user) {
      setFormData(JSON.parse(JSON.stringify(user)));
      if (user.role === 'patient') {
        const patientData = patients.find(p => p.email === user.email);
        if (patientData) {
          setPatientFormData(JSON.parse(JSON.stringify(patientData)));
           if (patientData.caretakerId) {
            const caretakerData = users.find(u => u.id === patientData.caretakerId);
            setCaretakerFormData(caretakerData ? JSON.parse(JSON.stringify(caretakerData)) : null);
          } else {
            setCaretakerFormData(null);
          }
        }
      }
    }
  }, [user]);

  const patientData = user?.role === 'patient'
    ? patients.find(p => p.email === user.email)
    : user?.role === 'caretaker'
    ? patients.find(p => p.caretakerId === user.id)
    : null;

  
  // Use state for assigned caretaker to reflect changes immediately
  const [assignedCaretaker, setAssignedCaretaker] = React.useState<User | null | undefined>(() => {
    if (patientData?.caretakerId) {
        return users.find(u => u.id === patientData.caretakerId);
    }
    return null;
  });

  const assignedPatient = user?.role === 'caretaker' ? patients.find(p => p.caretakerId === user.id) : null;
  
  React.useEffect(() => {
    if (patientFormData?.caretakerId) {
        const caretakerUser = users.find(u => u.id === patientFormData.caretakerId);
        setAssignedCaretaker(caretakerUser);
        setCaretakerFormData(caretakerUser ? JSON.parse(JSON.stringify(caretakerUser)) : null);
    } else {
        setAssignedCaretaker(null);
        setCaretakerFormData(null);
    }
  }, [patientFormData?.caretakerId]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
        if (!prev) return null;
        const newFormData = { ...prev };
        const keys = name.split('.');
        if (keys.length > 1 && keys[0] === 'details') {
            let current: any = newFormData.details || {};
            newFormData.details = current;
            for (let i = 1; i < keys.length - 1; i++) {
                if (!current[keys[i]]) {
                  current[keys[i]] = {};
                }
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = value;
        } else {
            (newFormData as any)[name] = value;
        }
        return newFormData;
    });
  };
  
  const handleCaretakerInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCaretakerFormData(prev => {
        if (!prev) return null;
        const newFormData = { ...prev };
        const keys = name.split('.');
        if (keys.length > 1 && keys[0] === 'details') {
            let current: any = newFormData.details || {};
            newFormData.details = current;
            for (let i = 1; i < keys.length - 1; i++) {
                if (!current[keys[i]]) {
                  current[keys[i]] = {};
                }
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = value;
        } else {
            (newFormData as any)[name] = value;
        }
        return newFormData;
    });
  };

  const handlePatientSelectChange = (name: keyof Patient) => (value: string) => {
    setPatientFormData(prev => {
        if (!prev) return null;
        return {
            ...prev,
            [name]: value === 'none' ? undefined : value,
        };
    });
  };

  const handleSelectChange = (name: string) => (value: string) => {
     setFormData(prev => {
        if (!prev) return null;
        return {
            ...prev,
            [name]: value,
        };
    });
  };

  const handlePatientInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPatientFormData(prev => {
        if (!prev) return null;
        // Assuming medicalHistory and currentMedications are comma-separated strings in the textarea
        const valueArray = value.split(',').map(item => item.trim()).filter(Boolean);
        return {
            ...prev,
            [name]: valueArray,
        };
    });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => {
          if (!prev) return null;
          return { ...prev, avatar: reader.result as string };
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemovePicture = () => {
    setFormData(prev => {
        if (!prev) return null;
        return { ...prev, avatar: "" };
    });
  };

  const handleSaveChanges = () => {
    if (formData) {
        updateUser(formData);
    }
    if (patientFormData && user?.role === 'patient') {
        updatePatient(patientFormData);
    }
    if (caretakerFormData) {
        updateUser(caretakerFormData);
    }
    toast({
        title: "Profile Updated",
        description: "Your changes have been saved successfully.",
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
     if (user) {
      setFormData(JSON.parse(JSON.stringify(user)));
      if (user.role === 'patient') {
        const patientData = patients.find(p => p.email === user.email);
        if (patientData) {
          setPatientFormData(JSON.parse(JSON.stringify(patientData)));
           if (patientData.caretakerId) {
            const caretakerData = users.find(u => u.id === patientData.caretakerId);
            setCaretakerFormData(caretakerData ? JSON.parse(JSON.stringify(caretakerData)) : null);
          } else {
             setCaretakerFormData(null);
          }
        }
      }
    }
    setIsEditing(false);
  }

  if (!user || !formData) {
    return null; // Or a loading state
  }

  const doctorDetails = formData.details as DoctorDetails;
  const caretakerDetails = formData.details as CaretakerDetails;
  const patientDetails = formData.details as PatientDetails;
  const currentCaretakerDetails = caretakerFormData?.details as CaretakerDetails | undefined;

  const availableCaretakers = users.filter(
    (u) =>
      u.role === "caretaker" &&
      !patients.some((p) => p.caretakerId === u.id && p.id !== patientFormData?.id)
  );

  const renderDoctorDetails = () => (
    <>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Professional Information</h3>
        <InfoItem icon={UserIcon} label="Gender" value={formData.gender} isEditing={isEditing}>
            <Select onValueChange={handleSelectChange('gender')} defaultValue={formData.gender}>
                <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
            </Select>
        </InfoItem>
         <InfoItem icon={Phone} label="Phone Number" value={doctorDetails?.phone} isEditing={isEditing}>
           <Input name="details.phone" value={doctorDetails?.phone || ''} onChange={handleInputChange} />
        </InfoItem>
        <InfoItem icon={Stethoscope} label="Education" value={doctorDetails?.education} isEditing={isEditing}>
            <Input name="details.education" value={doctorDetails?.education || ''} onChange={handleInputChange} />
        </InfoItem>
        <InfoItem icon={Building} label="Current Hospital" value={doctorDetails?.hospital} isEditing={isEditing}>
            <Input name="details.hospital" value={doctorDetails?.hospital || ''} onChange={handleInputChange} />
        </InfoItem>
        <InfoItem icon={Clock} label="Availability" value={doctorDetails?.availability} isEditing={isEditing}>
            <Input name="details.availability" value={doctorDetails?.availability || ''} onChange={handleInputChange} />
        </InfoItem>
      </div>
    </>
  );

  const renderPatientDetails = () => (
     <>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">General Information</h3>
         <InfoItem icon={UserIcon} label="Gender" value={formData.gender} isEditing={isEditing}>
            <Select onValueChange={handleSelectChange('gender')} defaultValue={formData.gender}>
                <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
            </Select>
        </InfoItem>
         <InfoItem icon={Phone} label="Phone Number" value={patientDetails?.phone} isEditing={isEditing}>
           <Input name="details.phone" value={patientDetails?.phone || ''} onChange={handleInputChange} />
        </InfoItem>
      </div>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Care Team</h3>
         <div className="space-y-4 p-4 border rounded-lg bg-muted/30">
            <h4 className="font-semibold text-md mb-2 flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Caretaker Details
            </h4>
            <Separator />
            {isEditing ? (
                <>
                    <InfoItem icon={UserIcon} label="Assign Caretaker">
                        <Select onValueChange={handlePatientSelectChange('caretakerId')} defaultValue={patientFormData?.caretakerId}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a caretaker" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                {availableCaretakers.map(ct => (
                                    <SelectItem key={ct.id} value={ct.id}>{ct.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </InfoItem>
                    {assignedCaretaker && caretakerFormData ? (
                         <>
                            <InfoItem icon={UserIcon} label="Caretaker Name" value={caretakerFormData.name} />
                            <InfoItem icon={Mail} label="Caretaker Email" value={caretakerFormData.email} />
                            <InfoItem icon={Phone} label="Caretaker Phone" value={currentCaretakerDetails?.phone}>
                                <Input name="details.phone" value={currentCaretakerDetails?.phone || ''} onChange={handleCaretakerInputChange} placeholder="Enter phone number"/>
                            </InfoItem>
                            <InfoItem icon={UserCog} label="Relationship to Patient" value={currentCaretakerDetails?.relationship}>
                                <Input name="details.relationship" value={currentCaretakerDetails?.relationship || ''} onChange={handleCaretakerInputChange} placeholder="e.g. Spouse, Son"/>
                            </InfoItem>
                        </>
                    ) : (
                         <p className="text-sm text-muted-foreground p-2">No caretaker assigned. Please assign one to edit details.</p>
                    )}
                </>
            ) : (
                assignedCaretaker && currentCaretakerDetails ? (
                   <>
                     <InfoItem icon={UserIcon} label="Name" value={assignedCaretaker.name} />
                     <InfoItem icon={Mail} label="Email" value={assignedCaretaker.email} />
                     <InfoItem icon={Phone} label="Phone" value={currentCaretakerDetails.phone} />
                     <InfoItem icon={UserCog} label="Relationship" value={currentCaretakerDetails.relationship} />
                   </>
                ) : (
                    <p className="text-sm text-muted-foreground p-2">No caretaker assigned.</p>
                )
            )}
        </div>
      </div>
      {patientFormData && (
        <>
            <Separator className="my-6" />
            <div className="space-y-4">
                <h3 className="text-lg font-semibold">My Health Details</h3>
                <InfoItem icon={BookHeart} label="Medical History" value={patientFormData.medicalHistory.join(', ')} isEditing={isEditing}>
                    <Textarea
                        name="medicalHistory"
                        value={patientFormData.medicalHistory.join(', ')}
                        onChange={handlePatientInputChange}
                        rows={4}
                        placeholder="e.g., Hypertension, Asthma"
                    />
                </InfoItem>
                 <InfoItem icon={Pill} label="Current Medications" value={patientFormData.currentMedications.join(', ')} isEditing={isEditing}>
                    <Textarea
                        name="currentMedications"
                        value={patientFormData.currentMedications.join(', ')}
                        onChange={handlePatientInputChange}
                        rows={4}
                        placeholder="e.g., Lisinopril 10mg, Albuterol Inhaler"
                    />
                </InfoItem>
            </div>
        </>
      )}
    </>
  );

  const renderCaretakerDetails = () => (
    <>
      <Separator className="my-6" />
       <div className="space-y-4">
        <h3 className="text-lg font-semibold">Personal Information</h3>
         <InfoItem icon={UserIcon} label="Gender" value={formData.gender} isEditing={isEditing}>
            <Select onValueChange={handleSelectChange('gender')} defaultValue={formData.gender}>
                <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
            </Select>
        </InfoItem>
         <InfoItem icon={Phone} label="Phone Number" value={caretakerDetails?.phone} isEditing={isEditing}>
           <Input name="details.phone" value={caretakerDetails?.phone || ''} onChange={handleInputChange} />
        </InfoItem>
       </div>
      <Separator className="my-6" />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Caretaker Information</h3>
        {assignedPatient ? (
          <InfoItem icon={UserCog} label="Monitoring Patient" value={assignedPatient.name} />
        ) : (
          <InfoItem icon={UserCog} label="Assignment" value="Not currently assigned to a patient." />
        )}
        <InfoItem icon={Heart} label="Relationship to Patient" value={caretakerDetails?.relationship} isEditing={isEditing}>
           <Input name="details.relationship" value={caretakerDetails?.relationship || ''} onChange={handleInputChange} />
        </InfoItem>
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
                        <AvatarImage src={formData.avatar || undefined} alt={formData.name} data-ai-hint="person" />
                        <AvatarFallback className="text-3xl">
                        {formData.name.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                     <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleAvatarChange}
                        className="hidden"
                        accept="image/*"
                      />
                    {isEditing && (
                        <div className="absolute -bottom-2 -right-2 flex gap-2">
                             <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={handleUploadClick}>
                                            <Upload className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Upload new picture</p>
                                    </TooltipContent>
                                </Tooltip>
                             </TooltipProvider>
                             <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="destructive" size="icon" className="h-8 w-8 rounded-full" onClick={handleRemovePicture}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Remove picture</p>
                                    </TooltipContent>
                                </Tooltip>
                             </TooltipProvider>
                        </div>
                    )}
                </div>
              <div className="space-y-1 pt-2">
                <CardTitle className="text-3xl">{formData.name}</CardTitle>
                <CardDescription>Your personal account details.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="space-y-4">
              <InfoItem icon={UserIcon} label="Full Name" value={formData.name} isEditing={isEditing}>
                 <Input name="name" value={formData.name} onChange={handleInputChange} />
              </InfoItem>
              <InfoItem icon={Mail} label="Email Address" value={formData.email} />
              <InfoItem icon={Shield} label="Role">
                <Badge variant="outline" className="capitalize">{formData.role}</Badge>
              </InfoItem>
            </div>
            
            {user.role === 'doctor' && renderDoctorDetails()}
            {user.role === 'patient' && renderPatientDetails()}
            {user.role === 'caretaker' && renderCaretakerDetails()}

             <div className="flex justify-end pt-4 border-t mt-6 gap-2">
                {isEditing ? (
                    <>
                        <Button variant="outline" onClick={handleCancel}>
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
            ) : value || value === '' ? (
                <p className="font-medium">{value}</p>
            ) : (
                 children
            )}
            </div>
        </div>
    )
}



    
