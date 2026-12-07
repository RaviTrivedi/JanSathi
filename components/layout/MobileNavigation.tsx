import {getTranslations} from 'next-intl/server';
import NavigationLinks from './NavigationLinks';

export default async function MobileNavigation() {
  const t = await getTranslations('Shell');
  return <nav className="mobile-nav" aria-label={t('primaryNav')}><NavigationLinks mobile /></nav>;
}
