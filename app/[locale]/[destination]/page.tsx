import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {getTranslations} from 'next-intl/server';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SectionHeader from '@/components/layout/SectionHeader';
import {destinations, footerLinks} from '@/components/layout/navigation';

const pending = [...destinations.filter(item => item.href !== '/'), ...footerLinks];

export function generateStaticParams() {
  return pending.map(item => ({destination: item.href.slice(1)}));
}

export async function generateMetadata({params}: PageProps<'/[locale]/[destination]'>): Promise<Metadata> {
  const {locale, destination} = await params;
  const item = pending.find(item => item.href === '/' + destination);
  if (!item) notFound();
  const t = await getTranslations({locale, namespace: 'Shell'});
  return {title: `${t(item.id)} | JanSaathi`, robots: {index: false}};
}

// One shared landing state until each destination has an approved feature page.
export default async function PendingDestination({params}: PageProps<'/[locale]/[destination]'>) {
  const {destination} = await params;
  const item = pending.find(item => item.href === '/' + destination);
  if (!item) notFound();
  const t = await getTranslations('Shell');
  return <>
    <Breadcrumbs items={[{label: t('home'), href: '/'}, {label: t(item.id)}]} />
    <SectionHeader headingLevel={1} title={t(item.id)} description={t('pending')} />
  </>;
}
