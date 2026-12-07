import categories from '../../data/categories/categories.json';
import helplines from '../../data/helplines/helplines.json';
import states from '../../data/locations/states.json';
import districts from '../../data/locations/districts.json';
import cities from '../../data/locations/cities.json';
import keywords from '../../data/search/keywords.json';
import {validateDirectory} from './validate';
import type {PublishedHelpline} from './models';

const directory = validateDirectory({categories, helplines, states, districts, cities, keywords});
const published = directory.helplines.filter((h): h is PublishedHelpline => h.status === 'published');
const aliasIndex = new Map(directory.keywords.map(k => [k.target.id, Object.values(k.aliases).flat()]));

export const listCategories = () => directory.categories.slice();
export const getCategory = (slug: string) => directory.categories.find(c => c.slug === slug);
export const getHelpline = (slug: string) => published.find(h => h.slug === slug);
export const listStates = () => directory.states.slice();
export const listDistricts = (stateId: string) => directory.districts.filter(d => d.stateId === stateId);
export const listCities = (districtId: string) => directory.cities.filter(c => c.districtId === districtId);
export const getAliases = (id: string): readonly string[] => aliasIndex.get(id) ?? [];

function locationAncestors(id: string): Set<string> {
  const city = directory.cities.find(c => c.id === id);
  const district = directory.districts.find(d => d.id === (city?.districtId ?? id));
  const state = directory.states.find(s => s.id === (district?.stateId ?? id));
  if (!state) throw new RangeError('Unknown location ID: ' + id);
  return new Set([state.countryCode, state.id, district?.id, city?.id].filter((v): v is string => !!v));
}

export function listHelplines(options: {categoryId?: string; locationId?: string} = {}): PublishedHelpline[] {
  const area = options.locationId ? locationAncestors(options.locationId) : undefined;
  return published.filter(h => {
    if (options.categoryId && !h.categoryIds.includes(options.categoryId)) return false;
    const c = h.coverage;
    switch (c.scope) {
      case 'national': return !area || area.has(c.countryCode);
      case 'state': return !area || area.has(c.stateId);
      case 'district': return !area || area.has(c.districtId);
      case 'city': return !area || area.has(c.cityId);
    }
  });
}
