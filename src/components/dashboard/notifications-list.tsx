import { Bell, Coins, Package, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

const notifications = [
  {
    id: 1,
    icon: <Coins className="h-5 w-5 text-green-500" />,
    title: "Distribution Completed",
    description: "Your monthly reward of ₹482.00 for June has been credited.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    icon: <Package className="h-5 w-5 text-blue-500" />,
    title: "New Tokens Available",
    description: "A new farm 'Maharashtra Solar Fields' is now open for investment.",
    time: "1 day ago",
    read: false,
  },
  {
    id: 3,
    icon: <Zap className="h-5 w-5 text-yellow-500" />,
    title: "Farm Output Change",
    description: "Rajasthan Solar Park output increased by 5% this month due to favorable weather.",
    time: "3 days ago",
    read: true,
  },
   {
    id: 4,
    icon: <Coins className="h-5 w-5 text-green-500" />,
    title: "Distribution Completed",
    description: "Your monthly reward of ₹180.80 for June has been credited.",
    time: "4 days ago",
    read: true,
  },
];

export function NotificationsList() {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Inbox</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex items-start gap-4 p-4 rounded-lg transition-colors ${
                !notification.read ? "bg-muted/50" : "hover:bg-muted/50"
              }`}
            >
              <div className="flex-shrink-0">{notification.icon}</div>
              <div className="flex-grow">
                <p className="font-semibold">{notification.title}</p>
                <p className="text-sm text-muted-foreground">{notification.description}</p>
              </div>
              <div className="flex-shrink-0 text-xs text-muted-foreground">{notification.time}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
