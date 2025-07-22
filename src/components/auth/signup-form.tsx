
"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Stethoscope, User as UserIcon, HeartHandshake, Loader2, ShieldCheck } from "lucide-react";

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

const detailsSchema = z
  .object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email." }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters." }),
    gender: z.enum(["Male", "Female", "Other"], {
      required_error: "Please select a gender.",
    }),
    phone: z.string().min(5, { message: "Please enter a valid phone number."}),
    role: z.enum(["doctor", "patient", "caretaker"], {
      required_error: "You need to select a role.",
    }),
    patientId: z.string().optional(),
    age: z.coerce.number().optional(),
    relationship: z.string().optional(),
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
  
const otpSchema = z.object({
    emailOtp: z.string().length(6, { message: "OTP must be 6 digits."}),
    phoneOtp: z.string().length(6, { message: "OTP must be 6 digits."}),
});

type DetailsFormValues = z.infer<typeof detailsSchema>;

export function SignupForm() {
  const { signup } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [step, setStep] = React.useState<'details' | 'otp'>('details');
  const [signupData, setSignupData] = React.useState<DetailsFormValues | null>(null);

  const detailsForm = useForm<DetailsFormValues>({
    resolver: zodResolver(detailsSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      age: undefined,
      relationship: "",
    },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
        emailOtp: "",
        phoneOtp: "",
    }
  });

  const role = detailsForm.watch("role");

  function handleDetailsSubmit(values: DetailsFormValues) {
    setError(null);
    setSignupData(values);
    setStep('otp');
    toast({
        title: "Verification Codes Sent",
        description: "Please check your email and phone for OTPs. (Hint: use 123456)"
    })
  }
  
  function handleOtpSubmit(values: z.infer<typeof otpSchema>) {
    setError(null);
    setIsLoading(true);

    // Mock OTP verification
    if (values.emailOtp !== '123456' || values.phoneOtp !== '123456') {
        setError("Invalid OTP. Please try again.");
        setIsLoading(false);
        return;
    }
    
    if (!signupData) {
        setError("An unexpected error occurred. Please start over.");
        setIsLoading(false);
        setStep('details');
        return;
    }

    setTimeout(() => {
      const result = signup(signupData);
      if (result.success && result.user) {
        toast({
          title: "Account Created Successfully!",
          description: "You have successfully signed up. Please log in.",
        });
        detailsForm.reset();
        otpForm.reset();
        setStep('details');
      } else {
        setError(result.error || "An unknown error occurred.");
        setStep('details'); // Go back to details form on error
      }
      setIsLoading(false);
    }, 1000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">
          {step === 'details' ? 'Create an Account' : 'Verification'}
        </CardTitle>
        <CardDescription>
          {step === 'details' 
            ? 'Enter your details below to get started.'
            : 'Enter the 6-digit codes sent to your email and phone.'
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === 'details' ? (
             <Form {...detailsForm}>
             <form onSubmit={detailsForm.handleSubmit(handleDetailsSubmit)} className="space-y-4">
               {error && (
                 <p className="text-sm font-medium text-destructive">{error}</p>
               )}
               <fieldset className="space-y-4">
                    <FormField
                       control={detailsForm.control}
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
                       control={detailsForm.control}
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
                       control={detailsForm.control}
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
                           control={detailsForm.control}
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
                       control={detailsForm.control}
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
                       control={detailsForm.control}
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
                               control={detailsForm.control}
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
                           control={detailsForm.control}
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
                           control={detailsForm.control}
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
   
                <Button type="submit" className="w-full">
                 Proceed to Verification
               </Button>
             </form>
           </Form>
        ) : (
            <Form {...otpForm}>
                <form onSubmit={otpForm.handleSubmit(handleOtpSubmit)} className="space-y-6">
                     {error && (
                        <p className="text-sm font-medium text-destructive">{error}</p>
                    )}
                    <FormField
                        control={otpForm.control}
                        name="emailOtp"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Email OTP</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter email OTP" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={otpForm.control}
                        name="phoneOtp"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Phone OTP</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter phone OTP" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-2">
                        <Button variant="outline" onClick={() => { setStep('details'); setError(null); }}>
                            Back
                        </Button>
                        <Button type="submit" className="w-full sm:w-auto" disabled={isLoading}>
                        {isLoading ? <><Loader2 className="animate-spin" /> Verifying...</> : <> <ShieldCheck className="mr-2"/> Verify & Create Account </>}
                        </Button>
                     </div>
                </form>
            </Form>
        )}
      </CardContent>
    </Card>
  );
}
