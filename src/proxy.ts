import { NextResponse, type NextRequest } from 'next/server';

// Launch setup for number1.studios: only the one-page portfolio is public.
// Every other page and API route (the older pricing, sign-up, admin and AI
// employee pages, and public/experiment) answers "page not found".
// Their code stays in the repo; add a path here to make it public again.
const PUBLIC_PATHS = new Set<string>(['/']);

export function proxy(request: NextRequest) {
  if (PUBLIC_PATHS.has(request.nextUrl.pathname)) {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL('/page-not-found', request.url));
}

export const config = {
  // Next.js build files and the favicon are always served.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
