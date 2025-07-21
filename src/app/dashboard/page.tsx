"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        switch (user.role) {
          case "doctor":
            router.replace("/dashboard/doctor");
            break;
          case "patient":
            router.replace("/dashboard/patient");
            break;
          case "caretaker":
            router.replace("/dashboard/caretaker");
            break;
          default:
            router.replace("/login");
        }
      } else {
        router.replace("/login");
      }
    }
  }, [user, loading, router]);

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}
