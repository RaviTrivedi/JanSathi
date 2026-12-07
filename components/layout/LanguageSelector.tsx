'use client';

import {useTransition} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';
import {routing, type Locale} from '@/i18n/routing';

const names: Record<Locale, string> = {en: 'English', gu: 'ગુજરાતી', hi: 'हिन्दी'};

export default function LanguageSelector() {
  const locale = useLocale();
  const t = useTranslations('Language');
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  function change(nextLocale: Locale) {
    const href = pathname + window.location.search + window.location.hash;
    startTransition(() => router.replace(href, {locale: nextLocale, scroll: false}));
  }
  return <>
    <div className="language-group" role="group" aria-label={t('label')} aria-busy={pending}>
      {routing.locales.map(code => <button type="button" key={code} lang={code}
        aria-pressed={code === locale} onClick={() => change(code)}>{names[code]}</button>)}
    </div>
    <select className="language-select" aria-label={t('label')} aria-busy={pending} value={locale}
      onChange={event => change(event.target.value as Locale)}>
      {routing.locales.map(code => <option key={code} value={code} lang={code}>{names[code]}</option>)}
    </select>
  </>;
}
