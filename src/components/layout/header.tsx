'use client';
import Link from 'next/link';
import { Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '../ui/skeleton';

const navLinks = [
  { href: '/buy', label: 'Buy Tokens' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/dashboard/user', label: 'Dashboard' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const pathname = usePathname();
  const { authState, logout, loading } = useAuth();
  
  const isAdminPath = pathname.startsWith('/dashboard/admin');

  return (
    <header className={cn("sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60", {
        'hidden': isAdminPath
    })}>
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">UrjaSetu</span>
        </Link>
        
        { loading ? (
          <div className="hidden md:flex items-center space-x-6">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-24" />
          </div>
        ) : authState.isAuthenticated && authState.role === 'user' && (
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        'transition-colors hover:text-primary flex items-center gap-2',
                        (pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/')) ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
              ))}
            </nav>
        )}

        <div className="flex flex-1 items-center justify-end space-x-4">
          { loading ? <Skeleton className="h-8 w-20" />
            : authState.isAuthenticated ? (
                <>
                    {authState.role === 'admin' && (
                        <Button asChild>
                            <Link href="/dashboard/admin">Admin Dashboard</Link>
                        </Button>
                    )}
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
