"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { FilePenLine } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  medication: z
    .string()
    .min(3, { message: "Medication name must be at least 3 characters." }),
  notes: z
    .string()
    .min(10, { message: "Notes must be at least 10 characters." }),
});

interface MedicationPrescriberProps {
    patientId: string;
}

export function MedicationPrescriber({ patientId }: MedicationPrescriberProps) {
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medication: "",
      notes: "",
    },
  });

  // This is a mock submission handler. In a real app, you would send this data to your backend.
  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);

    // Simulate API call to save the prescription
    setTimeout(() => {
        console.log("Prescribing for patient:", patientId, values);
        setIsLoading(false);
        form.reset();
        toast({
            title: "Prescription Sent",
            description: `The prescription for ${values.medication} has been added to the patient's record.`,
            className: 'bg-primary text-primary-foreground'
        });
    }, 1500);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FilePenLine className="h-6 w-6" />
          Prescribe Medication
        </CardTitle>
        <CardDescription>
          Add a new medication and dosage instructions for the patient.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="medication"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Medication Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Lisinopril 10mg" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes & Instructions</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={4}
                      placeholder="e.g., Take one tablet daily in the morning."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Submitting..." : "Submit Prescription"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
