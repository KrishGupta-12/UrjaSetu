import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export async function middleware(request: NextRequest) {
    const session = request.cookies.get('session');
    const { pathname } = request.nextUrl;

    // Exclude API routes from middleware processing
    if (pathname.startsWith('/api')) {
        return NextResponse.next();
    }

    // Return to /login if don't have a session
    if (!session) {
        if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard')) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        return NextResponse.next();
    }
 
    // Call our authentication endpoint to check if the session is valid
    const responseAPI = await fetch(`${request.nextUrl.origin}/api/auth/session`, {
        headers: {
            Cookie: `session=${session?.value}`,
        },
    });

    const data = await responseAPI.json();
 
    // If the session is invalid, return to /login
    if (responseAPI.status !== 200) {
        if (pathname.startsWith('/admin') || pathname.startsWith('/dashboard')) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        return NextResponse.next();
    }

    // Redirect authenticated users from login/signup
    if (pathname.startsWith('/login') || pathname.startsWith('/signup')) {
        return NextResponse.redirect(new URL(data.role === 'admin' ? '/admin' : '/dashboard', request.url));
    }
    
    // Protect admin routes
    if (pathname.startsWith('/admin') && data.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Protect user routes
    if (pathname.startsWith('/dashboard') && data.role !== 'user') {
        return NextResponse.redirect(new URL('/admin', request.url));
    }
 
    return NextResponse.next();
}
 
//Add your protected routes
export const config = {
    matcher: ['/admin/:path*', '/dashboard/:path*', '/buy/:path*', '/payment/:path*', '/login', '/signup', '/api/auth/session'],
}
