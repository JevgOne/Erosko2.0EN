import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Temporary pass-through middleware to fix MIDDLEWARE_INVOCATION_FAILED
// TODO: Fix NextAuth edge runtime issue
export default function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  // Exclude API routes, static files, and public business pages from auth check
  matcher: [
    '/((?!api/|_next/static|_next/image|favicon.ico|eroticke-podniky).*)',
  ],
};
