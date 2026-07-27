import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Match all paths except Next internals, API routes, the /admin panel and static files (with a dot).
  matcher: ['/((?!api|admin|_next|_vercel|.*\\..*).*)'],
};
