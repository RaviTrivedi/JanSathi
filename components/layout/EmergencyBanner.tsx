import {PhoneCall} from 'lucide-react';
import {getTranslations} from 'next-intl/server';

export default async function EmergencyBanner() {
  const t = await getTranslations('Shell');
  return (
    <section className="emergency-banner" aria-label={t('emergencyHeading')}>
      <div className="emergency-copy">
        <PhoneCall aria-hidden="true" size={24} />
        <div><p className="emergency-title">{t('emergencyHeading')}</p><p>{t('emergencyText')}</p></div>
      </div>
      <a href="tel:112"><PhoneCall size={20} aria-hidden="true" />{t('call')}</a>
    </section>
  );
}
