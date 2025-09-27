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
  Sun,
  Home,
  BarChart2,
  Award,
  Bell,
  LogOut
} from "lucide-react";
import { useAuth } from "@/context/auth-context";

const menuItems = [
  { href: "/dashboard/user", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/user/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/dashboard/user/rewards", label: "Rewards & Impact", icon: Award },
  { href: "/dashboard/user/notifications", label: "Notifications", icon: Bell },
];

export function UserSidebarContent() {
    const pathname = usePathname();
    const { logout } = useAuth();

    return (
        <>
            <SidebarHeader>
                <Link href="/dashboard/user" className="flex items-center gap-2">
                    <Sun className="w-6 h-6 text-primary" />
                    <span className="font-headline text-lg font-bold">UrjaSetu</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {menuItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                             <SidebarMenuButton
                                asChild
                                isActive={pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard/user')}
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
                     <SidebarMenuItem>
                        <SidebarMenuButton onClick={logout} asChild tooltip={{ children: 'Log Out' }}>
                            <div>
                                <LogOut />
                                <span>Log Out</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </>
    );
}
