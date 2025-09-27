"use client"

import Link from "next/link";
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart2,
  Award,
  Bell,
  ShoppingCart,
  MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard },
  { href: "/buy", label: "Marketplace", icon: ShoppingCart },
  { href: "/dashboard/user/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/dashboard/user/rewards", label: "Rewards", icon: Award },
  { href: "/dashboard/user/notifications", label: "Notifications", icon: Bell },
  { href: "/forum", label: "Community", icon: MessageSquare },
];

export function UserDashboardHeader() {
    const pathname = usePathname();

    return (
        <nav className="flex items-center space-x-6 text-sm font-medium mx-6">
            {menuItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        'transition-colors hover:text-primary flex items-center gap-2',
                        (pathname === item.href) ? 'text-primary' : 'text-muted-foreground'
                    )}
                >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}
