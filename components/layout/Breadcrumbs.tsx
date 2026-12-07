import {ChevronRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';

export default async function Breadcrumbs({items}: {
  items: readonly {label: string; href?: string}[];
}) {
  const t = await getTranslations('Shell');
  if (!items.length) return null;
  return (
    <nav className="breadcrumbs" aria-label={t('breadcrumbs')}>
      <ol>{items.map(({label, href}, index) => (
        <li key={href ?? label}>
          {index > 0 && <ChevronRight size={16} aria-hidden="true" />}
          {index === items.length - 1 ? <span aria-current="page">{label}</span> :
            href ? <Link href={href}>{label}</Link> : <span>{label}</span>}
        </li>
      ))}</ol>
    </nav>
  );
}
