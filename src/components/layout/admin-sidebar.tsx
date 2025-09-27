"use client"

import Link from "next/link";
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Landmark,
  Users,
  Sun,
  Home,
  CircuitBoard,
  FileText,
  Activity,
} from "lucide-react";

const menuItems = [
  { href: "/dashboard/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/admin/farms", label: "Farm Management", icon: Landmark },
  { href: "/dashboard/admin/distribution", label: "Distribution", icon: CircuitBoard },
  { href: "/dashboard/admin/reports", label: "AI Reports", icon: FileText },
  { href: "/dashboard/admin/users", label: "User Management", icon: Users },
  { href: "/dashboard/admin/monitoring", label: "Real-Time Monitoring", icon: Activity },
];

export function AdminSidebarContent() {
    const pathname = usePathname();

    return (
        <>
            <SidebarHeader>
                <Link href="/dashboard/admin" className="flex items-center gap-2">
                    <Sun className="w-6 h-6 text-primary" />
                    <span className="font-headline text-lg font-bold">UrjaSetu Admin</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {menuItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                             <SidebarMenuButton
                                asChild
                                isActive={pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard/admin')}
                                tooltip={{ children: item.label }}
                            >
                                <Link href={item.href}>
                                    <item.icon />
                                    <span>{item.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip={{ children: 'Back to Site' }}>
                            <Link href="/">
                                <Home />
                                <span>Back to Site</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </>
    );
}
