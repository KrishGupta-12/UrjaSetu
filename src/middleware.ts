import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export async function middleware(request: NextRequest) {
    const session = request.cookies.get('session');

    // Return to /login if don't have a session
    if (!session) {
        if (request.nextUrl.pathname.startsWith('/admin') || request.nextUrl.pathname.startsWith('/dashboard')) {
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
        if (request.nextUrl.pathname.startsWith('/admin') || request.nextUrl.pathname.startsWith('/dashboard')) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        return NextResponse.next();
    }

    // Redirect authenticated users from login/signup
    if (request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/signup')) {
        return NextResponse.redirect(new URL(data.role === 'admin' ? '/admin' : '/dashboard', request.url));
    }
    
    // Protect admin routes
    if (request.nextUrl.pathname.startsWith('/admin') && data.role !== 'admin') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // Protect user routes
    if (request.nextUrl.pathname.startsWith('/dashboard') && data.role !== 'user') {
        return NextResponse.redirect(new URL('/admin', request.url));
    }
 
    return NextResponse.next();
}
 
//Add your protected routes
export const config = {
    matcher: ['/admin/:path*', '/dashboard/:path*', '/buy/:path*', '/payment/:path*', '/login', '/signup'],
}
