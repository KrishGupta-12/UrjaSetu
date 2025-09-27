'use client';
import Link from 'next/link';
import { Sun } from 'lucide-react';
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

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-8 flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold">UrjaSetu</span>
        </Link>
        
        { authState.isAuthenticated && (
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {!isLandingPage && (
                <Link
                href="/"
                className={cn(
                    'transition-colors hover:text-primary',
                    pathname === '/' ? 'text-primary' : 'text-muted-foreground'
                )}
                >
                Home
                </Link>
            )}
            {navLinks.map((link) => (
                <Link
                key={link.href}
                href={link.href}
                className={cn(
                    'transition-colors hover:text-primary',
                    pathname.startsWith(link.href) ? 'text-primary' : 'text-muted-foreground'
                )}
                >
                {link.label}
                </Link>
            ))}
            {authState.role === 'admin' && (
                <Link
                    href="/admin"
                    className={cn(
                        'transition-colors hover:text-primary',
                        pathname.startsWith('/admin') ? 'text-primary' : 'text-muted-foreground'
                    )}
                >
                    Admin Panel
                </Link>
            )}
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
