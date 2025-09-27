"use client"

import Link from "next/link";
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";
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
  SolarPanel,
  Home,
  CircuitBoard,
  FileText
} from "lucide-react";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/farms", label: "Farm Management", icon: Landmark },
  { href: "/admin/distribution", label: "Manual Distribution", icon: CircuitBoard },
  { href: "/admin/reports", label: "AI Reports", icon: FileText },
  { href: "/admin/users", label: "User Management", icon: Users },
];

export function AdminSidebarContent() {
    const pathname = usePathname();

    return (
        <>
            <SidebarHeader>
                <Link href="/admin" className="flex items-center gap-2">
                    <SolarPanel className="w-6 h-6 text-primary" />
                    <span className="font-headline text-lg font-bold">UrjaSetu Admin</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {menuItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                             <SidebarMenuButton
                                asChild
                                isActive={pathname.startsWith(item.href) && (item.href !== '/admin' || pathname === '/admin')}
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
