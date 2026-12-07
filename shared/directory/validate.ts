import {approvedCategories, datasetSchema} from './schemas';
import type {DirectoryData} from './models';

export function validateDirectory(input: unknown): DirectoryData {
  const data = datasetSchema.parse(input);
  const errors: string[] = [];
  function unique(values: string[], field: string) {
    const seen = new Set<string>();
    for (const value of values) {
      if (seen.has(value)) errors.push(`Duplicate ${field}: ${value}`);
      seen.add(value);
    }
  }
  function requireRef(ids: Set<string>, ref: string, owner: string) {
    if (!ids.has(ref)) errors.push(`${owner} references missing ID ${ref}`);
  }

  const ids = (records: {id: string}[]) => new Set(records.map(record => record.id));
  unique(Object.values(data).flatMap(records => records.map(({id}) => id)), 'ID');
  for (const records of [data.categories, data.helplines, data.states]) {
    unique(records.map(r => r.slug), 'slug');
  }
  unique(data.districts.map(d => d.stateId + '/' + d.slug), 'district slug');
  unique(data.cities.map(c => c.districtId + '/' + c.slug), 'city slug');
  for (const slug of approvedCategories) {
    if (!data.categories.some(c => c.slug === slug)) errors.push('Missing approved category: ' + slug);
  }
  const stateIds = ids(data.states), districtIds = ids(data.districts), cityIds = ids(data.cities);
  const categoryIds = ids(data.categories), helplineIds = ids(data.helplines);
  for (const d of data.districts) requireRef(stateIds, d.stateId, d.id);
  for (const c of data.cities) requireRef(districtIds, c.districtId, c.id);
  for (const h of data.helplines) {
    for (const ref of h.categoryIds) {
      requireRef(categoryIds, ref, h.id);
      if (h.status === 'published' && data.categories.some(c => c.id === ref && c.mode === 'dynamic')) {
        errors.push(h.id + ' references a dynamic-only category');
      }
    }
    const c = h.coverage;
    if (c.scope === 'state') requireRef(stateIds, c.stateId, h.id);
    if (c.scope === 'district') requireRef(districtIds, c.districtId, h.id);
    if (c.scope === 'city') requireRef(cityIds, c.cityId, h.id);
  }
  unique(data.keywords.map(k => k.target.id), 'alias group for target');
  for (const k of data.keywords) {
    requireRef(k.target.kind === 'category' ? categoryIds : helplineIds, k.target.id, k.id);
    for (const terms of Object.values(k.aliases)) unique(terms.map(t => t.normalize('NFKC').toLowerCase()), k.id + ' alias');
  }
  for (const c of data.categories) {
    if (!data.keywords.some(k => k.target.id === c.id)) errors.push('Missing aliases: ' + c.id);
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return data;
}
