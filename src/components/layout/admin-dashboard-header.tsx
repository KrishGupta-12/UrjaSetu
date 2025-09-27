"use client"

import Link from "next/link";
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Landmark,
  Users,
  CircuitBoard,
  FileText,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/farms", label: "Farms", icon: Landmark },
  { href: "/dashboard/admin/distribution", label: "Distribution", icon: CircuitBoard },
  { href: "/dashboard/admin/reports", label: "AI Reports", icon: FileText },
  { href: "/dashboard/admin/users", label: "Users", icon: Users },
  { href: "/dashboard/admin/monitoring", label: "Monitoring", icon: Activity },
];

export function AdminDashboardHeader() {
    const pathname = usePathname();

    return (
        <nav className="flex items-center space-x-6 text-sm font-medium mx-6">
            <Link
                href="/dashboard/admin"
                className={cn(
                    'transition-colors hover:text-primary flex items-center gap-2 font-semibold',
                    pathname.startsWith('/dashboard') ? 'text-primary' : 'text-muted-foreground'
                )}
            >
                Dashboard
            </Link>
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
