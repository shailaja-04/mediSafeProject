
"use client";

import { MessageSquare, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { User, Patient } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import Link from 'next/link';
import { ScrollArea } from '../ui/scroll-area';

interface MessageCenterPanelProps {
    currentUser: User | null;
    patients: Patient[];
}


export function MessageCenterPanel({ currentUser, patients }: MessageCenterPanelProps) {
  if (!currentUser) return null;

  let conversations: Patient[] = [];

  if (currentUser.role === 'doctor') {
    conversations = patients;
  } else if (currentUser.role === 'patient') {
    const patient = patients.find(p => p.name === currentUser.name);
    if (patient) conversations.push(patient);
  } else if (currentUser.role === 'caretaker') {
    const patient = patients.find(p => p.caretakerId === currentUser.id);
    if (patient) conversations.push(patient);
  }

  const getNavigationUrl = (patient: Patient) => {
    switch (currentUser.role) {
      case 'doctor':
        return `/dashboard/doctor/${patient.id}`;
      case 'patient':
        return `/dashboard/patient`;
      case 'caretaker':
        return `/dashboard/caretaker`;
      default:
        return '#';
    }
  };


  return (
    <Card className="border-0 shadow-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6"/>
            Recent Messages
        </CardTitle>
        <CardDescription>
          Your recent conversations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
            <div className="space-y-4">
            {conversations.length > 0 ? (
                conversations.map((patient, index) => {
                    const lastMessage = patient.conversation[patient.conversation.length - 1];
                    const url = getNavigationUrl(patient);
                    
                    return (
                        <div key={patient.id}>
                            <Link href={url} className="block hover:bg-muted p-2 rounded-md">
                                <div className="flex items-start gap-3">
                                <Avatar className="h-10 w-10 border">
                                    <AvatarImage src={patient.avatar} />
                                    <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <p className="font-semibold text-sm">{currentUser.role === 'doctor' ? patient.name : 'Care Team'}</p>
                                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {lastMessage ? lastMessage.text : 'No messages yet.'}
                                    </p>
                                </div>
                                </div>
                            </Link>
                            {index < conversations.length - 1 && <Separator className="mt-4" />}
                        </div>
                    )
                })
            ) : (
                <p className="text-sm text-muted-foreground text-center py-8">No active conversations.</p>
            )}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
