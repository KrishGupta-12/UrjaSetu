import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
// Middleware is temporarily disabled to allow for mock authentication.
// The logic will be restored when live Firebase authentication is re-enabled.
export async function middleware(request: NextRequest) {
    return NextResponse.next();
}
 
// No paths are matched, effectively disabling the middleware.
export const config = {
    matcher: [],
}
