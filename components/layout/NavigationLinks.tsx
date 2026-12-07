'use client';

import {BookOpen, House, MapPin, Phone} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {destinations} from './navigation';

const icons = {home: House, helplines: Phone, nearby: MapPin, guides: BookOpen};

export default function NavigationLinks({mobile = false}: {mobile?: boolean}) {
  const path = usePathname();
  const t = useTranslations('Shell');
  return destinations.map(({id, href}) => {
    const exact = path === href;
    const active = exact || (href !== '/' && path.startsWith(href + '/'));
    const Icon = icons[id];
    return (
      <Link key={id} href={href} prefetch={false}
        aria-current={active ? (exact ? 'page' : 'location') : undefined}>
        {mobile && <Icon size={20} aria-hidden="true" />}
        <span>{t(id)}</span>
      </Link>
    );
  });
}
