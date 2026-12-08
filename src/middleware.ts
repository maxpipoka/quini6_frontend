import { defineMiddleware } from 'astro:middleware';
import * as Sentry from '@sentry/astro';

const PUBLIC_PATHS = [
  '/admin/login',
  '/admin/auth/login',
  '/admin/auth/csrf',
  '/admin/auth/me',
  '/admin/auth/logout',
  '/admin/auth/change-password',
  '/admin/auth/debug-cookies',
  '/admin/auth/refresh',
  '/admin/debug-cookies',
  '/admin/imports/upload',
  '/admin/health',
];

// Helper to get the correct origin from request headers (handles Vercel/proxy environments)
function getOrigin(request: Request): string {
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (host) {
    // Detect local development (localhost) to force http
    const isLocal = host.includes('localhost') || host.includes('127.0.0.1');
    const proto = isLocal ? 'http' : (request.headers.get('x-forwarded-proto') ?? 'https');
    return `${proto}://${host}`;
  }
  // Fallback to URL origin (works in local dev)
  return new URL(request.url).origin;
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect, request } = context;
  const pathname = url.pathname;

  // Extract request ID from incoming headers for Sentry correlation
  const requestId =
    context.request.headers.get('x-request-id') ?? context.request.headers.get('request-id') ?? '';
  if (requestId) {
    Sentry.setTag('requestId', requestId);
  }

  // Allow public paths
  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    console.log('[Middleware] PUBLIC PATH:', pathname);
    return next();
  }

  // Protect /api/admin/* routes (API endpoints require JWT Bearer token)
  if (pathname.startsWith('/api/admin')) {
    const authHeader = context.request.headers.get('authorization') ?? '';
    const hasBearerToken = authHeader.startsWith('Bearer ');

    // E2E tests can use x-test-session header
    const testSessionHeader = context.request.headers.get('x-test-session');
    const hasTestSession = testSessionHeader === 'test-session';

    console.log(
      '[Middleware] API Path:',
      pathname,
      'hasBearerToken:',
      hasBearerToken,
      'hasTestSession:',
      hasTestSession
    );

    if (!hasBearerToken && !hasTestSession) {
      console.log('[Middleware] NO BEARER TOKEN - Returning 401');
      return new Response(JSON.stringify({ message: 'No autorizado' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    console.log('[Middleware] API Session OK, proceeding');
  }

  // Protect page routes /admin/* (except login) - check for auth cookie
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    // Check for refresh token cookie (set by backend on login)
    const refreshTokenCookie = cookies.get('quini6_refresh_token');
    // Also check Authorization header for Bearer token (used by client-side fetches)
    const authHeader = context.request.headers.get('authorization') ?? '';
    const hasBearerToken = authHeader.startsWith('Bearer ');

    // E2E tests can use x-test-session header
    const testSessionHeader = context.request.headers.get('x-test-session');
    const hasTestSession = testSessionHeader === 'test-session';

    console.log(
      '[Middleware] Admin Page Path:',
      pathname,
      'hasRefreshCookie:',
      !!refreshTokenCookie?.value,
      'hasBearerToken:',
      hasBearerToken,
      'hasTestSession:',
      hasTestSession
    );

    if (!refreshTokenCookie?.value && !hasBearerToken && !hasTestSession) {
      console.log('[Middleware] NO SESSION - Redirecting to /admin/login');
      // Redirect to login page with current path as redirect parameter
      // Use getOrigin to handle Vercel/proxy environments correctly
      const origin = getOrigin(request);
      const loginUrl = new URL('/admin/login', origin);
      loginUrl.searchParams.set('redirect', pathname);
      return redirect(loginUrl.toString(), 302);
    }
    console.log('[Middleware] Admin Page Session OK, proceeding');
  }

  return next();
});
