'use client';

import {useState} from 'react';
import {Search} from 'lucide-react';
import type {FormEvent} from 'react';
import type {Locale, SearchResult} from '@/shared/directory/models';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

export default function HomeSearch({locale, stateId}: {locale: Locale; stateId: string}) {
  const t = useTranslations('Search');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = (event.currentTarget.elements.namedItem('home-query') as HTMLInputElement).value.trim();
    if (!query || status === 'loading') return;
    setStatus('loading');
    try {
      const {searchDirectory} = await import('@/shared/directory/search');
      setResults(searchDirectory(query, stateId));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }
  return <div className="home-search">
    <form role="search" onSubmit={submit} autoComplete="off">
      <label htmlFor="home-query">{t('label')}</label>
      <div className="entry-row">
        <div className="input-with-icon"><Search size={20} aria-hidden="true"/>
          <input id="home-query" type="search" placeholder={t('hint')} required
            disabled={status === 'loading'} onChange={() => setStatus('idle')} /></div>
        <button type="submit" className="home-button primary" disabled={status === 'loading'}>{t('submit')}</button>
      </div>
    </form>
    <p role="status">{status === 'done' ? (results.length ? t('count', {count: results.length}) : t('empty')) :
      status === 'loading' ? t('loading') : status === 'error' ? t('error') : ''}</p>
    {status === 'done' && results.length > 0 && <ul className="home-results">
      {results.map(hit => <li key={hit.record.id}>{hit.kind === 'category'
        ? <Link prefetch={false} href={{pathname: '/categories', query: {category: hit.record.slug}}}>{hit.record.name[locale]}</Link>
        : <a href={`tel:${hit.record.dialNumber}`}>{hit.record.name[locale]} · {t('dial', {number: hit.record.displayNumber})}</a>}</li>)}
    </ul>}
  </div>;
}
