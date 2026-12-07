import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import colors from '@/design-system/tokens/colors.json';
import radius from '@/design-system/tokens/radius.json';
import spacing from '@/design-system/tokens/spacing.json';
import typography from '@/design-system/tokens/typography.json';
import LanguageSelector from './language-selector';

export default async function Preview() {
  const t = await getTranslations('Preview');
  const samples = [
    {label: t('primary'), backgroundColor: colors.primary, color: colors.onPrimary},
    {label: t('discovery'), backgroundColor: colors.secondary, color: colors.onSecondary},
    {label: t('emergency'), backgroundColor: colors.error, color: colors.onError}
  ];

  return (
    <main className="grid min-h-svh content-center justify-items-center" style={{
      backgroundColor: colors.background, color: colors.onBackground, padding: spacing.padding.mobile
    }}>
      <div className="grid w-full justify-items-start" style={{maxWidth: spacing.maxContentWidth, gap: spacing.scale[4]}}>
        <Image src="/branding/logo.png" alt="JanSaathi / જનસાથી" width={240} height={80} preload />
        <h1 style={{fontSize: typography.styles.h1.fontSize.mobile / 16 + 'rem', fontWeight: typography.fontWeights.bold}}>
          {t('heading')}
        </h1>
        <p>{t('tagline')}</p>
        <LanguageSelector />
        <ul aria-label={t('palette')} className="flex flex-wrap" style={{gap: spacing.gridGap.mobile}}>
          {samples.map(({label, ...pair}) => (
            <li key={label} style={{...pair, padding: spacing.scale[2], borderRadius: radius.card}}>{label}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
