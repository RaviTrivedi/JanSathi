import {getAliases, listCategories, listHelplines} from './repository';
import type {SearchResult} from './models';

export function normalizeSearch(value: string): string {
  return value.normalize('NFKC').toLowerCase().trim().replace(/\s+/gu, ' ')
    .replace(/[૦-૯]/gu, d => String(d.charCodeAt(0) - 0x0ae6))
    .replace(/[०-९]/gu, d => String(d.charCodeAt(0) - 0x0966));
}

const categories = listCategories();
const categoryTerms = new Map(categories.map(c => [c.id, [...Object.values(c.name), ...getAliases(c.id)]]));
function score(hit: SearchResult, query: string): number {
  const phoneQuery = /^\+?[\d ()-]+$/.test(query);
  if (phoneQuery) {
    const digits = query.replace(/[ ()-]/g, '');
    return hit.kind === 'helpline' && hit.record.dialNumber === digits ? 0 : Infinity;
  }
  const names = Object.values(hit.record.name).map(normalizeSearch);
  if (names.includes(query)) return 1;
  const related = hit.kind === 'helpline'
    ? hit.record.categoryIds.flatMap(id => categoryTerms.get(id) ?? []).map(normalizeSearch) : [];
  if (related.includes(query)) return 2;
  const aliases = getAliases(hit.record.id).map(normalizeSearch);
  if (aliases.includes(query)) return 3;
  const description = hit.kind === 'category' ? hit.record.description : hit.record.purpose;
  const terms = [...names, ...aliases, ...related, ...Object.values(description).map(normalizeSearch)];
  return terms.some(term => term.includes(query)) ? 4 : Infinity;
}

/** No network, persistence or telemetry. Keep original display strings on each result. */
export function searchDirectory(input: string, locationId?: string): SearchResult[] {
  const query = normalizeSearch(input);
  if (!query) return [];
  const results: SearchResult[] = [
    ...listHelplines({locationId}).map(record => ({kind: 'helpline' as const, record})),
    ...categories.map(record => ({kind: 'category' as const, record}))
  ];
  return results.map(result => ({result, rank: score(result, query)}))
    .filter(hit => Number.isFinite(hit.rank))
    .sort((a, b) => a.rank - b.rank)
    .map(hit => hit.result);
}
