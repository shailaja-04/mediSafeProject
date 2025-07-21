
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Stethoscope, User as UserIcon, HeartHandshake, Loader2 } from "lucide-react";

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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { patients } from "@/lib/mock-data";

const formSchema = z
  .object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email." }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters." }),
    gender: z.enum(["Male", "Female", "Other"], {
      required_error: "Please select a gender.",
    }),
    role: z.enum(["doctor", "patient", "caretaker"], {
      required_error: "You need to select a role.",
    }),
    patientId: z.string().optional(),
    age: z.coerce.number().optional(),
    relationship: z.string().optional(),
    phone: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.role === "caretaker") {
        return !!data.patientId;
      }
      return true;
    },
    {
      message: "Please select a patient to care for.",
      path: ["patientId"],
    }
  )
  .refine(
    (data) => {
      if (data.role === "caretaker") {
        return !!data.relationship && data.relationship.length > 2;
      }
      return true;
    },
    {
      message: "Relationship must be at least 3 characters.",
      path: ["relationship"],
    }
  )
  .refine(
    (data) => {
      if (data.role === "caretaker") {
        return !!data.phone && data.phone.length > 5;
      }
      return true;
    },
    {
      message: "Please enter a valid phone number.",
      path: ["phone"],
    }
  )
  .refine(
    (data) => {
      if (data.role === "patient") {
        return data.age !== undefined && data.age > 0;
      }
      return true;
    },
    {
      message: "Please enter a valid age.",
      path: ["age"],
    }
  );

export function SignupForm() {
  const router = useRouter();
  const { signup } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      age: undefined,
      relationship: "",
      phone: ""
    },
  });

  const role = form.watch("role");

  function onSubmit(values: z.infer<typeof formSchema>) {
    setError(null);
    setIsLoading(true);
    setTimeout(() => {
      const result = signup(values);
      if (result.success && result.user) {
        toast({
          title: "Account Created",
          description: "You have successfully signed up. Please log in.",
        });
        form.reset();
      } else {
        setError(result.error || "An unknown error occurred.");
      }
      setIsLoading(false);
    }, 1000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create an Account</CardTitle>
        <CardDescription>
          Enter your details below to get started.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {error && (
              <p className="text-sm font-medium text-destructive">{error}</p>
            )}
            <fieldset className="space-y-4">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                            <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input placeholder="name@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                            <Input type="password" placeholder="••••••••" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select your gender" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Role</FormLabel>
                        <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                        >
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="doctor">
                                <span className="flex items-center gap-2">
                                <Stethoscope className="h-4 w-4" /> Doctor
                                </span>
                            </SelectItem>
                            <SelectItem value="patient">
                                <span className="flex items-center gap-2">
                                <UserIcon className="h-4 w-4" /> Patient
                                </span>
                            </SelectItem>
                            <SelectItem value="caretaker">
                                <span className="flex items-center gap-2">
                                <HeartHandshake className="h-4 w-4" /> Caretaker
                                </span>
                            </SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    {role === "patient" && (
                        <FormField
                            control={form.control}
                            name="age"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Age</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="Enter your age" {...field} value={field.value ?? ''} onChange={event => field.onChange(+event.target.value)} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    )}
                    {role === "caretaker" && (
                    <>
                        <FormField
                        control={form.control}
                        name="relationship"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Relationship to Patient</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Spouse, Son, Daughter" {...field} value={field.value ?? ""} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                                <Input type="tel" placeholder="Enter your phone number" {...field} value={field.value ?? ""} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="patientId"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Patient to Care For</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                            >
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a patient" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                {patients
                                    .filter((p) => !p.caretakerId)
                                    .map((patient) => (
                                    <SelectItem key={patient.id} value={patient.id}>
                                        {patient.name}
                                    </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </>
                    )}
            </fieldset>

             <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <><Loader2 className="animate-spin" /> Creating Account...</> : "Create Account"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
