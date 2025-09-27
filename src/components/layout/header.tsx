'use client';
import Link from 'next/link';
import { Sun, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';

const userNavLinks = [
  { href: '/buy', label: 'Buy Tokens' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/about', label: 'About' },
];

const adminNavLinks = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/farms', label: 'Farms' },
    { href: '/admin/distribution', label: 'Distribution' },
    { href: '/admin/reports', label: 'Reports' },
]

export function Header() {
  const pathname = usePathname();
  const { authState, logout } = useAuth();
  const isLandingPage = pathname === '/';

  const getNavLinks = () => {
    if (authState.role === 'admin') return adminNavLinks;
    if (authState.role === 'user') return userNavLinks;
    return [];
  }

  const navLinks = getNavLinks();
  const isAdmin = authState.role === 'admin';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href={isAdmin ? "/admin" : "/"} className="mr-8 flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">UrjaSetu</span>
        </Link>
        
        { authState.isAuthenticated && (!isLandingPage || isAdmin) && (
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                {isAdmin && (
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
                    'transition-colors hover:text-primary',
                    (pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/')) ? 'text-primary' : 'text-muted-foreground'
                )}
                >
                {link.label}
                </Link>
            ))}
            </nav>
        )}

        <div className="flex flex-1 items-center justify-end space-x-4">
          { authState.isAuthenticated ? (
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
