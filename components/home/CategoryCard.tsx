import {Accessibility, Bird, Brain, Building2, Droplet, Flame, HeartPulse, PawPrint,
  Siren, ShieldAlert, Baby, ShieldCheck, Car, Leaf, Stethoscope, Users} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import type {Category, Locale} from '@/shared/directory/models';

const icons = {
  medical: HeartPulse, police: ShieldAlert, fire: Flame, 'womens-safety': Users,
  'senior-citizens': Accessibility, 'child-protection': Baby, 'mental-health': Brain,
  'public-utilities': Building2, 'bird-rescue': Bird, 'animal-rescue': PawPrint,
  cybercrime: ShieldCheck, 'disaster-assistance': Siren, 'roadside-assistance': Car,
  'wildlife-rescue': Leaf, 'veterinary-care': Stethoscope, 'blood-banks': Droplet
};

export default function CategoryCard({category, locale}: {category: Category; locale: Locale}) {
  const Icon = icons[category.slug];
  return <Link className="home-card category-card" prefetch={false}
    href={{pathname: '/categories', query: {category: category.slug}}}>
    <span className="home-icon"><Icon aria-hidden="true" /></span>
    <h3>{category.name[locale]}</h3><p>{category.description[locale]}</p>
  </Link>;
}
