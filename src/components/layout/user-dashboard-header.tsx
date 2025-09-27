"use client"

import Link from "next/link";
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart2,
  Award,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/user/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/dashboard/user/rewards", label: "Rewards", icon: Award },
  { href: "/dashboard/user/notifications", label: "Notifications", icon: Bell },
];

export function UserDashboardHeader() {
    const pathname = usePathname();

    return (
        <div className="sticky top-16 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <nav className="flex items-center space-x-6 text-sm font-medium">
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
            </div>
        </div>
    );
}
