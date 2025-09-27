'use client';

import { usePathname } from 'next/navigation';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import Chatbot from '@/components/chatbot/chatbot';
import { AuthProvider } from '@/context/auth-context';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const noHeaderPaths = ['/login', '/signup'];
  const showHeader = !noHeaderPaths.includes(pathname) && !pathname.startsWith('/admin');
  const showFooter = !pathname.startsWith('/admin');

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Source+Code+Pro:wght@400;500&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
        <title>UrjaSetu - Invest in Solar</title>
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
            <div className="flex flex-col min-h-screen bg-background">
                {showHeader && <Header />}
                <main className="flex-grow">{children}</main>
                {showFooter && <Footer />}
            </div>
            <Chatbot />
            <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
