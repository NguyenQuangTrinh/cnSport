import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This is a simple middleware to demonstrate path-based protection.
// In a real project, we would also check the JWT token for roles here.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Basic check for /admin routes
  if (pathname.startsWith('/admin')) {
    // Check if there is an auth token in cookies
    const authToken = request.cookies.get('token'); // In this project, tokens are handled via authService and often stored in localStorage,
                                                   // however, for SSR and Middleware, Cookies are the standard approach.
                                                   
    // Note: Since this project relies on Redux + LocalStorage for auth state, 
    // the true role check is performed by RoleGuard on the client. 
    // This middleware just provides a basic layer.
    
    // Uncomment when cookie-based auth is implemented in the backend
    /*
    if (!authToken) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    */
  }

  return NextResponse.next();
}

// Config to specify which paths should be handled by this middleware
export const config = {
  matcher: ['/admin/:path*'],
};
