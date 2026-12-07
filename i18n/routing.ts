import {locales} from '../shared/locale';
import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales,
  defaultLocale: 'en',
  localePrefix: 'always',
  localeDetection: true,
  localeCookie: {name: 'JANSAATHI_LOCALE', maxAge: 60 * 60 * 24 * 365},
  alternateLinks: true
});

export type {Locale} from '../shared/locale';
