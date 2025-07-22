
"use client";

import * as React from "react";
import { Stethoscope, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { User, DoctorDetails } from "@/lib/types";

interface DoctorSearchProps {
  doctors: User[];
  onSelectDoctor: (doctor: User) => void;
}

export function DoctorSearch({ doctors, onSelectDoctor }: DoctorSearchProps) {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredDoctors = doctors.filter((doctor) => {
    const details = doctor.details as DoctorDetails;
    const searchTermLower = searchTerm.toLowerCase();
    const nameMatch = doctor.name.toLowerCase().includes(searchTermLower);
    const specialtyMatch = details.education?.toLowerCase().includes(searchTermLower);
    return nameMatch || specialtyMatch;
  });

  return (
    <div className="flex flex-col h-[450px]">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search by name or specialty..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>
      <ScrollArea className="flex-1 pr-4">
        <div className="space-y-4">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted cursor-pointer"
              onClick={() => onSelectDoctor(doctor)}
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border">
                  <AvatarImage src={doctor.avatar} alt={doctor.name} data-ai-hint="person" />
                  <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-primary">{doctor.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Stethoscope className="h-4 w-4" />
                    {doctor.details?.education || "General Practice"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredDoctors.length === 0 && (
          <div className="text-center text-muted-foreground py-10">
            No doctors found.
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
