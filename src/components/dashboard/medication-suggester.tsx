"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Bot, Pill, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { generateMedicationRecommendation } from "@/ai/flows/medication-recommendation";
import type { MedicationRecommendationOutput } from "@/ai/flows/medication-recommendation";
import { Skeleton } from "../ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

const formSchema = z.object({
  patientHealthRecords: z.string().min(10, {
    message: "Patient health records must be at least 10 characters.",
  }),
  reportedProblems: z.string().min(10, {
    message: "Reported problems must be at least 10 characters.",
  }),
});

interface MedicationSuggesterProps {
  patientHealthRecords: string;
  reportedProblems: string;
}

export function MedicationSuggester({ patientHealthRecords, reportedProblems }: MedicationSuggesterProps) {
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<MedicationRecommendationOutput | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      patientHealthRecords: patientHealthRecords || "",
      reportedProblems: reportedProblems || "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const recommendation = await generateMedicationRecommendation(values);
      setResult(recommendation);
    } catch (e) {
      setError("Failed to generate recommendation. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Medication Suggester
        </CardTitle>
        <CardDescription>
          Generate medication ideas based on patient data and reported issues.
          This tool is for suggestion purposes only.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="patientHealthRecords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Patient Health Records</FormLabel>
                  <FormControl>
                    <Textarea rows={5} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reportedProblems"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reported Problems</FormLabel>
                  <FormControl>
                    <Textarea rows={4} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Generating..." : "Generate Suggestion"}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(isLoading || result || error) && (
        <CardContent>
          {isLoading && <LoadingSkeleton />}
          {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
          {result && <RecommendationResult result={result} />}
        </CardContent>
      )}
    </Card>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-8 w-1/4 mt-4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
    </div>
  );
}

function RecommendationResult({ result }: { result: MedicationRecommendationOutput }) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Pill className="h-5 w-5" /> Suggested Medications
      </h3>
      <p className="text-muted-foreground whitespace-pre-wrap">{result.medicationRecommendation}</p>
      
      <h3 className="text-lg font-semibold flex items-center gap-2 pt-4">
        <Bot className="h-5 w-5" /> Reasoning
      </h3>
      <p className="text-muted-foreground whitespace-pre-wrap">{result.reasoning}</p>
    </div>
  );
}
