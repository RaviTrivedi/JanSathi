export const locales = ['en', 'gu', 'hi'] as const;
export type Locale = (typeof locales)[number];
