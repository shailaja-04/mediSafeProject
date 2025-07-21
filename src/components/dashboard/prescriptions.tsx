"use client";

import type { Prescription } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Pill } from "lucide-react";

interface PrescriptionsProps {
  prescriptions: Prescription[];
}

export function Prescriptions({ prescriptions }: PrescriptionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Pill className="h-6 w-6" />
          Doctor's Prescriptions
        </CardTitle>
        <CardDescription>
          Medications and notes from your doctor.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[250px] pr-4">
          {prescriptions.length > 0 ? (
            <div className="space-y-4">
              {prescriptions.map((p, index) => (
                <div key={p.id}>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                       <h4 className="font-semibold text-primary">{p.medication}</h4>
                       <p className="text-xs text-muted-foreground">{p.date}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {p.notes}
                    </p>
                    <p className="text-xs text-muted-foreground pt-1">
                      - {p.prescribedBy}
                    </p>
                  </div>
                   {index < prescriptions.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">
              No prescriptions have been added yet.
            </p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
