import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export async function middleware(request: NextRequest) {
    const session = request.cookies.get('session');
    const { pathname } = request.nextUrl;

    // Exclude API routes from middleware processing
    if (pathname.startsWith('/api')) {
        return NextResponse.next();
    }

    // Allow access to login/signup pages even without a session
    if (!session && (pathname.startsWith('/login') || pathname.startsWith('/signup'))) {
        return NextResponse.next();
    }

    // Redirect to /login if there's no session and the user tries to access a protected route
    if (!session && (pathname.startsWith('/admin') || pathname.startsWith('/dashboard') || pathname.startsWith('/buy') || pathname.startsWith('/payment'))) {
        return NextResponse.redirect(new URL('/login', request.url));
    }
 
    // If there is a session, validate it
    if(session) {
        const responseAPI = await fetch(`${request.nextUrl.origin}/api/auth/session`, {
            headers: {
                Cookie: `session=${session?.value}`,
            },
        });

        const data = await responseAPI.json();
    
        // If the session is invalid, redirect to /login and clear the cookie
        if (responseAPI.status !== 200) {
            const response = NextResponse.redirect(new URL('/login', request.url));
            response.cookies.delete('session');
            return response;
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
        if ((pathname.startsWith('/dashboard') || pathname.startsWith('/buy') || pathname.startsWith('/payment')) && data.role !== 'user') {
            return NextResponse.redirect(new URL('/admin', request.url));
        }
    }
 
    return NextResponse.next();
}
 
//Add your protected routes
export const config = {
    matcher: ['/admin/:path*', '/dashboard/:path*', '/buy/:path*', '/payment/:path*', '/login', '/signup', '/api/auth/session'],
}
