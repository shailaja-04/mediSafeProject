import { Bell, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Notification } from '@/lib/types';
import { cn } from '@/lib/utils';


export function NotificationsPanel({ notifications }: { notifications: Notification[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Bell className="h-6 w-6"/>
            Notifications
        </CardTitle>
        <CardDescription>
          Recent health events and alerts for your patient.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className=" space-y-4">
          {notifications.map((notification, index) => (
            <div key={notification.id}>
              <div
                className="mb-4 grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0"
              >
                <span className={cn(
                    "flex h-2 w-2 translate-y-1 rounded-full",
                    !notification.read ? 'bg-primary' : 'bg-muted-foreground'
                )} />
                <div className="space-y-1">
                  <p className={cn(
                      "text-sm",
                      !notification.read ? "font-medium" : "text-muted-foreground"
                  )}>
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {notification.date}
                  </p>
                </div>
              </div>
              {index < notifications.length - 1 && <Separator/>}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
