import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'gu', 'hi'],
  defaultLocale: 'en',
  localePrefix: 'always',
  localeDetection: true,
  localeCookie: {name: 'JANSAATHI_LOCALE', maxAge: 60 * 60 * 24 * 365},
  alternateLinks: true
});

export type Locale = (typeof routing.locales)[number];
