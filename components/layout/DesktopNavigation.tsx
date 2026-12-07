import {getTranslations} from 'next-intl/server';
import NavigationLinks from './NavigationLinks';

export default async function DesktopNavigation() {
  const t = await getTranslations('Shell');
  return <nav className="desktop-nav" aria-label={t('primaryNav')}><NavigationLinks /></nav>;
}
