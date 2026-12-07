import {getTranslations} from 'next-intl/server';
import SectionHeader from '@/components/layout/SectionHeader';
import colors from '@/design-system/tokens/colors.json';
import radius from '@/design-system/tokens/radius.json';
import spacing from '@/design-system/tokens/spacing.json';

export default async function Preview() {
  const t = await getTranslations('Preview');
  const samples = [
    {label: t('primary'), backgroundColor: colors.primary, color: colors.onPrimary},
    {label: t('discovery'), backgroundColor: colors.secondary, color: colors.onSecondary},
    {label: t('emergency'), backgroundColor: colors.error, color: colors.onError}
  ];
  return <section className="grid" style={{gap: spacing.gridGap.mobile}}>
    <SectionHeader headingLevel={1} title={t('heading')} />
    <ul aria-label={t('palette')} className="flex flex-wrap" style={{gap: spacing.gridGap.mobile}}>
      {samples.map(({label, ...pair}) => (
        <li key={label} style={{...pair, padding: spacing.scale[2], borderRadius: radius.card}}>{label}</li>
      ))}
    </ul>
  </section>;
}
