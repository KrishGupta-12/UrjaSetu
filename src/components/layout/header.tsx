'use client';
import Link from 'next/link';
import { Sun, Home, LayoutDashboard, Landmark, CircuitBoard, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '../ui/skeleton';

const userNavLinks = [
  { href: '/buy', label: 'Buy Tokens' },
  { href: '/dashboard/user', label: 'Dashboard' },
  { href: '/about', label: 'About' },
];

const adminNavLinks = [
    { href: "/dashboard/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/admin/farms", label: "Farms", icon: Landmark },
    { href: "/dashboard/admin/distribution", label: "Distribution", icon: CircuitBoard },
    { href: "/dashboard/admin/reports", label: "AI Reports", icon: FileText },
]

export function Header() {
  const pathname = usePathname();
  const { authState, logout, loading } = useAuth();
  
  const navLinks = authState.role === 'admin' ? adminNavLinks : userNavLinks;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href={authState.role === 'admin' ? "/dashboard/admin" : "/"} className="mr-8 flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">UrjaSetu</span>
        </Link>
        
        { loading ? (
          <div className="hidden md:flex items-center space-x-6">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-24" />
          </div>
        ) : authState.isAuthenticated && (
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              {authState.role === 'admin' && (
                  <Link
                      href="/"
                      className={cn('transition-colors hover:text-primary flex items-center gap-1', 'text-muted-foreground')}
                      >
                      <Home className="h-4 w-4" />
                      Site
                  </Link>
              )}
              {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        'transition-colors hover:text-primary flex items-center gap-2',
                        (pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/' && link.href !== '/dashboard/admin')) ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {authState.role === 'admin' && link.icon && <link.icon className="h-4 w-4"/>}
                    {link.label}
                  </Link>
              ))}
            </nav>
        )}

        <div className="flex flex-1 items-center justify-end space-x-4">
          { loading ? <Skeleton className="h-8 w-20" />
            : authState.isAuthenticated ? (
              <Button onClick={logout} variant="secondary">Log Out</Button>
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
