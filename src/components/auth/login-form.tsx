"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Stethoscope, User, HeartHandshake, Mail, KeyRound, ShieldCheck, Loader2 } from "lucide-react";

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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";


const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(1, { message: "Password is required." }),
  role: z.enum(["doctor", "patient", "caretaker"], {
    required_error: "You need to select a role.",
  }),
});

const forgotPasswordEmailSchema = z.object({
    email: z.string().email({ message: "Please enter a valid email." }),
});

const resetPasswordSchema = z.object({
    otp: z.string().length(6, { message: "OTP must be 6 digits." }),
    newPassword: z.string().min(8, { message: "Password must be at least 8 characters." }),
});

export function LoginForm() {
  const router = useRouter();
  const { login, resetPassword } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [isForgotPassDialogOpen, setIsForgotPassDialogOpen] = React.useState(false);
  const [forgotPassStep, setForgotPassStep] = React.useState<'email' | 'reset'>('email');
  const [userEmail, setUserEmail] = React.useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const forgotPasswordEmailForm = useForm<z.infer<typeof forgotPasswordEmailSchema>>({
    resolver: zodResolver(forgotPasswordEmailSchema),
    defaultValues: { email: "" }
  });

  const resetPasswordForm = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { otp: "", newPassword: "" }
  });


  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    // Simulate API call
    setTimeout(() => {
      const user = login(values.email, values.password, values.role);
      if (user) {
        router.push("/dashboard");
      } else {
        setError("Invalid credentials or user does not exist with that role.");
      }
      setIsLoading(false);
    }, 1000);
  }

  function handleSendOtp(values: z.infer<typeof forgotPasswordEmailSchema>) {
    setUserEmail(values.email);
    setForgotPassStep('reset');
    toast({
        title: "OTP Sent",
        description: "A one-time password has been sent to your email. (Hint: use 123456)",
    });
  }

  function handleResetPassword(values: z.infer<typeof resetPasswordSchema>) {
    setIsLoading(true);
    setError(null);
    
    // Mock OTP verification
    if (values.otp !== '123456') {
        resetPasswordForm.setError("otp", { type: "manual", message: "Invalid OTP."});
        setIsLoading(false);
        return;
    }

    const result = resetPassword(userEmail, values.newPassword);
    
    setTimeout(() => {
      if (result.success) {
        toast({
            title: "Password Reset Successful",
            description: "You can now log in with your new password.",
        });
        setIsForgotPassDialogOpen(false);
        setForgotPassStep('email');
        forgotPasswordEmailForm.reset();
        resetPasswordForm.reset();
      } else {
        setError(result.error || "An unknown error occurred.");
      }
      setIsLoading(false);
    }, 1000);
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>
            Sign in to your account to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <p className="text-sm font-medium text-destructive">{error}</p>
              )}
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
              <div className="text-right">
                <Button
                    type="button"
                    variant="link"
                    className="p-0 h-auto text-xs"
                    onClick={() => setIsForgotPassDialogOpen(true)}
                >
                    Forgot password?
                </Button>
              </div>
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
                            <User className="h-4 w-4" /> Patient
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
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Dialog open={isForgotPassDialogOpen} onOpenChange={setIsForgotPassDialogOpen}>
        <DialogContent>
            {forgotPassStep === 'email' && (
                <>
                    <DialogHeader>
                        <DialogTitle>Forgot Password</DialogTitle>
                        <DialogDescription>
                            Enter your email address and we'll send you an OTP to reset your password.
                        </DialogDescription>
                    </DialogHeader>
                    <Form {...forgotPasswordEmailForm}>
                        <form onSubmit={forgotPasswordEmailForm.handleSubmit(handleSendOtp)} className="space-y-4 py-4">
                             <FormField
                                control={forgotPasswordEmailForm.control}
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
                             <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit">
                                    <Mail className="mr-2 h-4 w-4" />
                                    Send OTP
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </>
            )}

            {forgotPassStep === 'reset' && (
                <>
                     <DialogHeader>
                        <DialogTitle>Reset Your Password</DialogTitle>
                        <DialogDescription>
                            Enter the OTP sent to {userEmail} and choose a new password.
                        </DialogDescription>
                    </DialogHeader>
                     <Form {...resetPasswordForm}>
                        <form onSubmit={resetPasswordForm.handleSubmit(handleResetPassword)} className="space-y-4 py-4">
                            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                            <FormField
                                control={resetPasswordForm.control}
                                name="otp"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>One-Time Password (OTP)</FormLabel>
                                    <FormControl>
                                    <Input placeholder="123456" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                             <FormField
                                control={resetPasswordForm.control}
                                name="newPassword"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>New Password</FormLabel>
                                    <FormControl>
                                    <Input type="password" placeholder="••••••••" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setForgotPassStep('email')}>Back</Button>
                                <Button type="submit" disabled={isLoading}>
                                    {isLoading ? <Loader2 className="animate-spin" /> : <KeyRound />}
                                    {isLoading ? "Resetting..." : "Reset Password"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </>
            )}
        </DialogContent>
      </Dialog>
    </>
  );
}
