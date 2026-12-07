import {z} from 'zod';
import {locales} from '../locale';

const text = z.string().trim().min(1);
const key = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const url = z.url({protocol: /^https$/});
const localized = z.strictObject({
  en: text.regex(/[a-z]/i),
  gu: text.regex(/\p{Script=Gujarati}/u),
  hi: text.regex(/\p{Script=Devanagari}/u)
});
const entity = {id: key, slug: key, name: localized};
export const approvedCategories = [
  'police', 'medical', 'fire', 'womens-safety', 'child-protection', 'mental-health',
  'bird-rescue', 'animal-rescue', 'cybercrime', 'senior-citizens', 'disaster-assistance',
  'roadside-assistance', 'wildlife-rescue', 'veterinary-care', 'blood-banks', 'public-utilities'
] as const;

const category = {...entity, slug: z.enum(approvedCategories), description: localized};
export const categorySchema = z.discriminatedUnion('mode', [
  z.strictObject({...category, mode: z.literal('static')}),
  z.strictObject({...category, mode: z.literal('dynamic'), nearbyQuery: text}),
  z.strictObject({...category, mode: z.literal('hybrid'), nearbyQuery: text})
]);

const location = {...entity, sourceUrl: url};
export const stateSchema = z.strictObject({...location, countryCode: z.literal('IN')});
export const districtSchema = z.strictObject({...location, stateId: key});
export const citySchema = z.strictObject({...location, districtId: key});

export const coverageSchema = z.discriminatedUnion('scope', [
  z.strictObject({scope: z.literal('national'), countryCode: z.literal('IN')}),
  z.strictObject({scope: z.literal('state'), stateId: key}),
  z.strictObject({scope: z.literal('district'), districtId: key}),
  z.strictObject({scope: z.literal('city'), cityId: key})
]);

const verification = z.strictObject({
  source: z.strictObject({publisher: text, url}),
  verifiedOn: z.iso.date().refine(date => date <= new Date().toISOString().slice(0, 10), 'Future review date'),
  method: z.literal('official-source-review'),
  evidence: text
});
const contact = {...entity, categoryIds: z.array(key).min(1).refine(ids => new Set(ids).size === ids.length),
  purpose: localized, coverage: coverageSchema};
const number = z.string().regex(/^\+?[0-9]{3,15}$/);
export const helplineSchema = z.discriminatedUnion('status', [
  z.strictObject({...contact, status: z.literal('published'), verification, dialNumber: number,
    displayNumber: z.string().regex(/^[+0-9() -]+$/), operatingHours: localized.optional(),
    tollFree: z.boolean().optional()}),
  z.strictObject({...contact, status: z.literal('draft')})
]).refine(h => h.status === 'draft' || h.displayNumber.replace(/[() -]/g, '') === h.dialNumber,
  'Displayed number differs from dialable number');

export const keywordSchema = z.strictObject({
  id: key, target: z.strictObject({kind: z.enum(['category', 'helpline']), id: key}),
  aliases: z.strictObject({
    en: z.array(localized.shape.en).min(1), gu: z.array(localized.shape.gu).min(1),
    hi: z.array(localized.shape.hi).min(1), romanized: z.array(text.regex(/^[a-z0-9 '’-]+$/i)).min(1)
  })
});

export const datasetSchema = z.strictObject({
  categories: z.array(categorySchema), helplines: z.array(helplineSchema),
  states: z.array(stateSchema), districts: z.array(districtSchema), cities: z.array(citySchema),
  keywords: z.array(keywordSchema)
});

export const localeSchema = z.enum(locales);
