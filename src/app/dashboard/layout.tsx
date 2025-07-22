"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/logo";
import { UserNav } from "@/components/dashboard/user-nav";
import { Loader2, Bell, MessageSquare, Search } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { NotificationsPanel } from "@/components/dashboard/notifications-panel";
import { notifications as initialNotifications, patients as initialPatients, users as initialUsers } from "@/lib/mock-data";
import { MessageCenterPanel } from "@/components/dashboard/message-center-panel";
import type { Notification, Patient, User } from "@/lib/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { DoctorSearch } from "@/components/dashboard/doctor-search";
import { ChatPanel } from "@/components/dashboard/chat-panel";
import { DoctorProfile } from "@/components/dashboard/doctor-profile";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<User | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const doctors = initialUsers.filter(u => u.role === 'doctor');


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
      } catch (error) => {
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
    const patientConversation = patient.conversation || [];
    return count + patientConversation.filter(m => !m.read && m.senderId !== user.id).length;
  }, 0);
  
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const handleMarkNotificationsRead = () => {
    if (unreadNotificationsCount > 0) {
        const updatedNotifications = notifications.map(n => ({ ...n, read: true }));
        setNotifications(updatedNotifications);
    }
  };

  const handleSelectDoctor = (doctor: User) => {
    setSelectedDoctor(doctor);
    setIsSearchOpen(false);
  };
  
  const handleCloseProfile = () => {
    setSelectedDoctor(null);
  }

  const handleMessageDoctor = () => {
    if (selectedDoctor) {
      setIsChatOpen(true);
    }
  }


  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <Logo />
          <div className="flex flex-1 items-center justify-end space-x-2">
            <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
                <Search className="h-5 w-5" />
                <span className="sr-only">Search Doctors</span>
            </Button>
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
             <Popover onOpenChange={(open) => !open && handleMarkNotificationsRead()}>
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

      <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
          <DialogContent className="sm:max-w-[625px]">
              <DialogHeader>
                  <DialogTitle>Find a Doctor</DialogTitle>
                   <DialogDescription>
                        Search for a doctor by name or specialty.
                    </DialogDescription>
              </DialogHeader>
              <DoctorSearch doctors={doctors} onSelectDoctor={handleSelectDoctor} />
          </DialogContent>
      </Dialog>
      
       <Dialog open={!!selectedDoctor && !isChatOpen} onOpenChange={(open) => !open && handleCloseProfile()}>
          <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                  <DialogTitle>Doctor Profile</DialogTitle>
              </DialogHeader>
               {selectedDoctor && <DoctorProfile doctor={selectedDoctor} />}
               <DialogFooter>
                   <Button variant="outline" onClick={handleCloseProfile}>Close</Button>
                   <Button onClick={handleMessageDoctor}>
                       <MessageSquare className="mr-2 h-4 w-4" />
                       Message
                   </Button>
               </DialogFooter>
          </DialogContent>
      </Dialog>

      <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
        <DialogContent className="sm:max-w-[600px] h-[700px] flex flex-col">
          <DialogHeader>
            <DialogTitle>Chat with {selectedDoctor?.name}</DialogTitle>
            <DialogDescription>
              Start a new conversation with your selected doctor.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-grow">
             <ChatPanel 
                patientId={user?.role === 'patient' ? (patients.find(p => p.email === user.email)?.id || '') : ''}
                currentUser={user}
                // In a real app, you'd fetch or start a new conversation thread here
                conversation={[]} 
              />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
