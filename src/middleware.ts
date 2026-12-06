import { defineMiddleware } from 'astro:middleware';

// Security headers for the staff-only admin pages (rendered on demand).
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (context.url.pathname.startsWith('/admin')) {
    const h = response.headers;
    h.set('X-Frame-Options', 'DENY');
    h.set('Content-Security-Policy', "frame-ancestors 'none'");
    h.set('X-Content-Type-Options', 'nosniff');
    h.set('Referrer-Policy', 'same-origin');
    h.set('Cache-Control', 'no-store');
    h.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
});
