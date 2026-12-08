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

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies } = context;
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

  // Page routes (/admin/*) are protected client-side by AuthProvider using JWT
  // No server-side cookie validation - avoids cross-domain issues

  return next();
});
