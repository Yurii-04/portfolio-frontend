import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // AUTH
  const { pathname } = request.nextUrl;
  const hasRefreshToken = request.cookies.has('refreshToken');
  const isAdminPage = pathname.startsWith('/admin');
  const isLoginPage = pathname === '/auth';

  if (isAdminPage && !hasRefreshToken) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  if (isLoginPage && hasRefreshToken) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  // HEADERS
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-current-path', request.nextUrl.pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};