import {hasLocale} from 'next-intl';
import createMiddleware from 'next-intl/middleware';
import {NextResponse, type NextRequest} from 'next/server';
import {routing} from './i18n/routing';

const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const [, prefix, ...segments] = request.nextUrl.pathname.split('/');
  // Normalize language-like prefixes while keeping the page and query intact.
  if (/^[a-z]{2}(?:-[a-z]{2})?$/i.test(prefix) && !hasLocale(routing.locales, prefix)) {
    const language = prefix.split('-')[0].toLowerCase();
    const locale = hasLocale(routing.locales, language) ? language : routing.defaultLocale;
    const url = request.nextUrl.clone();
    url.pathname = ['', locale, ...segments].join('/');
    return NextResponse.redirect(url);
  }

  return localize(request);
}

export const config = {
  matcher: '/((?!api(?:/|$)|_next(?:/|$)|_vercel(?:/|$)|branding(?:/|$)|.*\\..*).*)'
};
