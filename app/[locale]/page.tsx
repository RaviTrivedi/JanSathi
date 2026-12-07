import {getTranslations} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {BadgeCheck, Flag, MapPin} from 'lucide-react';
import SectionHeader from '@/components/layout/SectionHeader';
import CategoryCard from '@/components/home/CategoryCard';
import HelplineCard from '@/components/home/HelplineCard';
import GuideCard from '@/components/home/GuideCard';
import HomeSearch from '@/components/home/HomeSearch';
import guides from '@/data/guides/previews.json';
import {getCategory, listHelplines, listStates, listDistricts, listCities} from '@/shared/directory/repository';
import {routing} from '@/i18n/routing';
import './home.css';

const featured = ['medical', 'police', 'fire', 'womens-safety', 'senior-citizens',
  'child-protection', 'mental-health', 'public-utilities'];

export default async function Home({params}: PageProps<'/[locale]'>) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({locale, namespace: 'Home'});
  const state = listStates().find(s => s.slug === 'gujarat')!;
  const categories = featured.map(getCategory).filter(c => c !== undefined);
  const contacts = listHelplines({locationId: state.id}).slice(0, 4);
  const cities = listDistricts(state.id).flatMap(d => listCities(d.id))
    .sort((a, b) => a.name[locale].localeCompare(b.name[locale], locale));

  return <>
    <section className="home-section" aria-labelledby="find-heading">
      <SectionHeader headingLevel={1} id="find-heading" title={t('heading')} />
      <HomeSearch locale={locale} stateId={state.id} />
    </section>
    <section className="home-section" aria-labelledby="categories-heading">
      <SectionHeader id="categories-heading" title={t('categories')} action={{href: '/categories', label: t('allCategories')}} />
      <div className="home-grid categories-grid">
        {categories.map(category => <CategoryCard key={category.id} category={category} locale={locale}/>)}
      </div>
    </section>
    <section className="home-section" aria-labelledby="contacts-heading">
      <SectionHeader id="contacts-heading" title={t('contacts')} />
      {contacts.length ? <div className="home-grid contacts-grid">{contacts.map(record =>
        <HelplineCard key={record.id} record={record} locale={locale}
          coverage={record.coverage.scope === 'national' ? t('india') : state.name[locale]} />)}</div>
        : <p className="home-card">{t('noContacts')}</p>}
    </section>
    <section className="home-panel nearby-panel" aria-labelledby="nearby-heading">
      <SectionHeader id="nearby-heading" title={t('nearby')} description={t('nearbyText')}/>
      <form className="nearby-entry" action={`/${locale}/nearby`}>
        <label htmlFor="home-city">{t('location')}</label>
        <div className="entry-row">
          <select id="home-city" name="city" defaultValue="">
            <option value="">{t('location')}</option>
            {cities.map(city => <option key={city.id} value={city.id}>{city.name[locale]}</option>)}
          </select>
          <button className="home-button discovery"><MapPin size={20} aria-hidden="true"/>{t('explore')}</button>
        </div>
      </form>
    </section>
    <section className="home-section" aria-labelledby="guides-heading">
      <SectionHeader id="guides-heading" title={t('guides')}/>
      <div className="home-grid guides-grid">{guides.map(guide =>
        <GuideCard key={guide.id} guide={guide} locale={locale} readLabel={t('readGuide')}/>)}</div>
    </section>
    <section className="home-panel trust-panel" aria-labelledby="trust-heading">
      <div><p className="trust-label"><BadgeCheck size={16} aria-hidden="true"/>{t('independent')}</p>
        <SectionHeader id="trust-heading" title={t('trust')} description={t('trustText')}/>
      </div>
      <details className="report-info">
        <summary className="home-button outlined"><Flag size={16} aria-hidden="true"/>{t('report')}</summary>
        <p>{t('reportInfo')}</p>
      </details>
    </section>
  </>;
}
