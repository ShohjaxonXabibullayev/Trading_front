import createMiddleware from 'next-intl/middleware';
import { locales } from './i18n/request';
import { NextRequest } from 'next/server';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale: 'uz',
  localePrefix: 'always'
});

export default function proxy(request: NextRequest) {
  const response = intlMiddleware(request);
  
  // Add current URL to headers so server components can access it
  response.headers.set('x-url', request.url);
  
  return response;
}

export const config = {
  // Match all pathnames except for
  // - if they start with `/api`, `/_next` or `/_vercel`
  // - the ones containing a dot (e.g. `favicon.ico`)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'
]
};
