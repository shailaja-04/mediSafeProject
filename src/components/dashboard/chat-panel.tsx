"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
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
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message, User } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { users, patients as mockPatients } from "@/lib/mock-data";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";

const formSchema = z.object({
  message: z.string().min(1, {
    message: "Message cannot be empty.",
  }),
});

interface ChatPanelProps {
  patientId: string;
  currentUser: User | null;
  conversation: Message[];
}

export function ChatPanel({ patientId, currentUser, conversation }: ChatPanelProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [messages, setMessages] = React.useState(conversation);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  React.useEffect(() => {
    if (!currentUser) return;

    const hasUnread = messages.some(m => !m.read && m.senderId !== currentUser.id);

    if (hasUnread) {
        const updatedMessages = messages.map(m => 
            m.senderId !== currentUser.id ? { ...m, read: true } : m
        );
        setMessages(updatedMessages);

        // This is a hack for the prototype to communicate state change back to the layout.
        // In a real app, you would use a global state manager (like Redux, Zustand) or an API call.
        try {
            const storedPatients = JSON.parse(localStorage.getItem("mockPatients") || JSON.stringify(mockPatients));
            const patientIndex = storedPatients.findIndex((p: any) => p.id === patientId);
            if (patientIndex > -1) {
                storedPatients[patientIndex].conversation = updatedMessages;
                localStorage.setItem("mockPatients", JSON.stringify(storedPatients));
                // Dispatch a storage event to notify other components (like the layout) of the change.
                window.dispatchEvent(new Event("storage"));
            }
        } catch (error) {
            console.error("Failed to update localStorage", error);
        }
    }

    if(scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight });
    }
  }, [messages, currentUser, patientId]);


  // This is a mock submission handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!currentUser) return;
    setIsLoading(true);

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      timestamp: new Date().toISOString(),
      text: values.message,
      read: false,
    };

    setTimeout(() => {
      setMessages(prev => [...prev, newMessage]);
      setIsLoading(false);
      form.reset();
      toast({
        title: "Message Sent",
        description: "Your message has been added to the conversation.",
      });
    }, 500);
  }

  const getSender = (senderId: string) => users.find(u => u.id === senderId);

  return (
    <Card className="flex flex-col h-[500px]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-6 w-6" />
          Care Team Chat
        </CardTitle>
        <CardDescription>
          Communicate with your patient and care team.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea ref={scrollAreaRef} className="h-full pr-4">
          <div className="space-y-4">
            {messages.map((message) => {
              const sender = getSender(message.senderId);
              const isCurrentUser = message.senderId === currentUser?.id;
              return (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-end gap-2",
                    isCurrentUser ? "justify-end" : "justify-start"
                  )}
                >
                  {!isCurrentUser && (
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                           <Avatar className="h-8 w-8">
                              <AvatarImage src={sender?.avatar} />
                              <AvatarFallback>{sender?.name.charAt(0)}</AvatarFallback>
                           </Avatar>
                        </TooltipTrigger>
                        <TooltipContent>
                           <p>{sender?.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  )}
                  <div
                    className={cn(
                      "max-w-xs rounded-lg p-3 text-sm md:max-w-md",
                      isCurrentUser
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    )}
                  >
                    <p>{message.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="pt-4 border-t">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex w-full items-start gap-2"
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Textarea
                      rows={1}
                      placeholder="Type your message..."
                      {...field}
                      className="resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isLoading}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send Message</span>
            </Button>
          </form>
        </Form>
      </CardFooter>
    </Card>
  );
}
