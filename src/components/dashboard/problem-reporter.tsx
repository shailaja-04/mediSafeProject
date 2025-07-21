"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Send } from "lucide-react";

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
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  problem: z.string().min(10, {
    message: "Please describe the problem in at least 10 characters.",
  }),
});

export function ProblemReporter() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      problem: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    // Simulate sending the report to the doctor
    setTimeout(() => {
      setIsLoading(false);
      form.reset();
      toast({
        title: "Report Sent",
        description: "Your health concern has been sent to your doctor.",
        variant: 'default',
        className: 'bg-accent text-accent-foreground border-accent'
      });
    }, 1500);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Report a Problem</CardTitle>
        <CardDescription>
          Feeling unwell? Describe your problem below to notify your doctor.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="problem"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe your health concern</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={5}
                      placeholder="e.g., I've had a persistent headache for the last 2 days..."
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
              <Send className="mr-2 h-4 w-4" />
              {isLoading ? "Sending..." : "Send Report"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
