import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {footerLinks} from './navigation';

export default async function Footer() {
  const t = await getTranslations('Shell');
  const preview = await getTranslations('Preview');
  return (
    <footer className="site-footer">
      <div className="shell-width footer-row">
        <div><p className="footer-tagline">{preview('tagline')}</p><p>{t('disclaimer')}</p></div>
        <nav aria-label={t('footerNav')}>
          {footerLinks.map(({id, href}) => <Link key={id} href={href} prefetch={false}>{t(id)}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
