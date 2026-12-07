import {Link} from '@/i18n/navigation';

type Props = {
  title: string;
  id?: string;
  headingLevel?: 1 | 2 | 3 | 4;
  description?: string;
  action?: {label: string; href: string};
};

export default function SectionHeader({title, id, headingLevel = 2, description, action}: Props) {
  const Heading = (`h${headingLevel}`) as 'h1' | 'h2' | 'h3' | 'h4';
  return (
    <div className="section-heading">
      <div><Heading id={id}>{title}</Heading>{description && <p>{description}</p>}</div>
      {action && <Link href={action.href} aria-label={`${action.label} · ${title}`}>{action.label}</Link>}
    </div>
  );
}
