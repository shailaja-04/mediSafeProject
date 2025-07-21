
"use client";

import { MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { User } from "@/lib/types";

interface DoctorListProps {
  doctors: User[];
  onMessage: (doctor: User) => void;
}

export function DoctorList({ doctors, onMessage }: DoctorListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Connect with a Doctor</CardTitle>
        <CardDescription>
          Find a doctor and start a conversation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[250px] pr-4">
          <div className="space-y-4">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="flex items-center justify-between p-2 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={doctor.avatar} alt={doctor.name} data-ai-hint="person" />
                    <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-primary">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {doctor.details?.education}
                    </p>
                     <p className="text-xs text-muted-foreground">
                      {doctor.details?.hospital}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => onMessage(doctor)}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Message
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
