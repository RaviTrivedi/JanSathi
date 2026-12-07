import {Phone} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import type {Locale, PublishedHelpline} from '@/shared/directory/models';

export default async function HelplineCard({record, coverage, locale}: {
  record: PublishedHelpline; coverage: string; locale: Locale;
}) {
  const t = await getTranslations('Home');
  const {source, verifiedOn} = record.verification;
  const date = new Intl.DateTimeFormat(locale, {dateStyle: 'medium', timeZone: 'UTC'}).format(new Date(verifiedOn));
  const emergency = record.slug === 'erss';
  return <article className="home-card helpline-card">
    <p className="helpline-area">{coverage}</p>
    <h3>{record.name[locale]}</h3>
    <strong className="helpline-number" dir="ltr">{record.displayNumber}</strong>
    <p>{record.purpose[locale]}</p>
    <a className={'home-button ' + (emergency ? 'urgent' : 'primary')} href={'tel:' + record.dialNumber}
      aria-label={t('callNamed', {name: record.name[locale], number: record.displayNumber})}>
      <Phone size={16} aria-hidden="true"/>{t('call', {number: record.displayNumber})}
    </a>
    <div className="source-info"><a href={source.url}>{t('source')}: <span lang="en">{source.publisher}</span></a>
      <p>{t('checked')} <time dateTime={verifiedOn}>{date}</time></p></div>
  </article>;
}
