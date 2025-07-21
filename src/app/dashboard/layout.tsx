"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/logo";
import { UserNav } from "@/components/dashboard/user-nav";
import { Loader2, Bell, MessageSquare } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { NotificationsPanel } from "@/components/dashboard/notifications-panel";
import { notifications as initialNotifications, patients as initialPatients } from "@/lib/mock-data";
import { MessageCenterPanel } from "@/components/dashboard/message-center-panel";
import type { Notification, Patient } from "@/lib/types";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [patients, setPatients] = useState<Patient[]>(initialPatients);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);
  
  // This is a mock way of updating patient data when a message is "read" in a chat panel.
  // In a real app, this would be handled via a global state management solution or API calls.
  useEffect(() => {
    const handleStorageChange = () => {
       try {
        const updatedPatients = localStorage.getItem("mockPatients");
        if (updatedPatients) {
          setPatients(JSON.parse(updatedPatients));
        }
      } catch (error) {
        console.error("Failed to update patient state from localStorage", error);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    // Initial load from storage in case it was updated in another tab/component
    handleStorageChange();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    }
  }, []);


  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  
  const unreadMessagesCount = patients.reduce((count, patient) => {
    return count + patient.conversation.filter(m => !m.read && m.senderId !== user.id).length;
  }, 0);

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const handleMarkNotificationsRead = () => {
    if (unreadNotificationsCount > 0) {
        const updatedNotifications = notifications.map(n => ({ ...n, read: true }));
        setNotifications(updatedNotifications);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <Logo />
          <div className="flex flex-1 items-center justify-end space-x-2">
             <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <MessageSquare className="h-5 w-5" />
                    {unreadMessagesCount > 0 && (
                     <span className="absolute top-1 right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-primary/90 justify-center text-xs text-primary-foreground">{unreadMessagesCount}</span>
                     </span>
                   )}
                    <span className="sr-only">Messages</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-96" align="end">
                <MessageCenterPanel currentUser={user} patients={patients} />
              </PopoverContent>
            </Popover>
             <Popover onOpenChange={(open) => open && handleMarkNotificationsRead()}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                   {unreadNotificationsCount > 0 && (
                     <span className="absolute top-1 right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-primary/90 justify-center text-xs text-primary-foreground">{unreadNotificationsCount}</span>
                     </span>
                   )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-96" align="end">
                <NotificationsPanel notifications={notifications} />
              </PopoverContent>
            </Popover>
            <UserNav user={user} />
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
