import { NotificationsList } from "@/components/dashboard/notifications-list";

export default function NotificationsPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-2">Notifications</h1>
      <p className="text-muted-foreground mb-8">Recent alerts and updates on your investments.</p>
      <NotificationsList />
    </div>
  );
}
