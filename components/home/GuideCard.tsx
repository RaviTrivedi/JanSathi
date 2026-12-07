import {ArrowRight, BookOpen, FileText, ShieldCheck} from 'lucide-react';
import type {Locale} from '@/shared/locale';

export type GuidePreview = {
  id: string; title: Record<Locale, string>; summary: Record<Locale, string>;
  sourceUrl: string; sourceLanguage: string;
};
const icons = {emergency: FileText, fraud: ShieldCheck, legal: BookOpen};

export default function GuideCard({guide, locale, readLabel}: {
  guide: GuidePreview; locale: Locale; readLabel: string;
}) {
  const Icon = icons[guide.id as keyof typeof icons] ?? BookOpen;
  return <article className="home-card guide-card">
    <span className="home-icon"><Icon size={20} aria-hidden="true"/></span>
    <h3>{guide.title[locale]}</h3><p>{guide.summary[locale]}</p>
    <a className="text-action" href={guide.sourceUrl} hrefLang={guide.sourceLanguage}
      aria-label={`${readLabel} · ${guide.title[locale]}`}>{readLabel}<ArrowRight size={16} aria-hidden="true"/></a>
  </article>;
}
