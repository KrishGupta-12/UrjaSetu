'use client';
import Link from 'next/link';
import {
  Sun,
  LayoutDashboard,
  BarChart2,
  Award,
  Bell,
  ShoppingCart,
  Landmark,
  CircuitBoard,
  FileText,
  Users,
  Activity,
  Home,
  ArrowRightLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '../ui/skeleton';

const mainNavLinks = [
  { href: '/about', label: 'About' },
];

const userNavLinks = [
    { href: '/dashboard/user', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/user/buy', label: 'Marketplace', icon: ShoppingCart },
    { href: '/dashboard/user/transactions', label: 'Transactions', icon: ArrowRightLeft },
    { href: '/dashboard/user/analytics', label: 'Analytics', icon: BarChart2 },
    { href: '/dashboard/user/rewards', label: 'Rewards', icon: Award },
    { href: '/dashboard/user/notifications', label: 'Notifications', icon: Bell },
];

const adminDashboardLinks = [
  { href: '/dashboard/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/admin/farms', label: 'Farms', icon: Landmark },
  { href: '/dashboard/admin/distribution', label: 'Distribution', icon: CircuitBoard },
  { href: '/dashboard/admin/reports', label: 'AI Reports', icon: FileText },
  { href: '/dashboard/admin/users', label: 'Users', icon: Users },
  { href: '/dashboard/admin/monitoring', label: 'Monitoring', icon: Activity },
];


export function Header() {
  const pathname = usePathname();
  const { authState, logout, loading } = useAuth();
  
  const isUserDashboard = pathname.startsWith('/dashboard/user');
  const isAdminDashboard = pathname.startsWith('/dashboard/admin');

  let navLinks = mainNavLinks;
  if (authState.isAuthenticated) {
    if (isUserDashboard) {
        navLinks = userNavLinks;
    } else if (isAdminDashboard) {
        navLinks = adminDashboardLinks;
    }
  }


  return (
    <header className={cn("sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60")}>
      <div className="container flex h-16 items-center">
        <Link href={isUserDashboard ? "/dashboard/user" : isAdminDashboard ? "/dashboard/admin" : "/"} className="mr-8 flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">UrjaSetu</span>
        </Link>
        
        <nav className="flex-1 items-center space-x-6 text-sm font-medium hidden md:flex">
          {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                    'transition-colors hover:text-primary flex items-center gap-2',
                    (pathname === link.href) ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {link.label}
              </Link>
          ))}
          {(isUserDashboard || isAdminDashboard) && (
             <Link
                href="/"
                className='transition-colors hover:text-primary flex items-center gap-2 text-muted-foreground'
              >
                <Home className="h-4 w-4" />
                Back to Site
              </Link>
          )}
        </nav>


        <div className="flex items-center justify-end space-x-4">
          { loading ? <Skeleton className="h-8 w-20" />
            : authState.isAuthenticated ? (
                <>
                    <Button onClick={logout} variant="secondary">Log Out</Button>
                </>
            ) : (
              <>
                <Button asChild>
                  <Link href="/login">Log In</Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </>
          )}
        </div>
      </div>
    </header>
  );
}
