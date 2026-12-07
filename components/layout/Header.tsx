import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import DesktopNavigation from './DesktopNavigation';
import LanguageSelector from './LanguageSelector';

export default async function Header() {
  const t = await getTranslations('Shell');
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">{t('skip')}</a>
      <div className="shell-width header-row">
        <Link className="brand-link" href="/" aria-label={`JanSaathi / જનસાથી · ${t('home')}`}>
          <Image src="/branding/logo.png" alt="JanSaathi / જનસાથી" width={144} height={48} preload />
        </Link>
        <DesktopNavigation />
        <div className="header-controls">
          <LanguageSelector />
          <select className="location-select" aria-label={t('location')} disabled>
            <option>{t('gujarat')}</option>
          </select>
        </div>
      </div>
    </header>
  );
}
