import type {z} from 'zod';
import type {categorySchema, helplineSchema, stateSchema, districtSchema, citySchema, datasetSchema} from './schemas';
export type {Locale} from '../locale';

export type Category = z.infer<typeof categorySchema>;
export type Helpline = z.infer<typeof helplineSchema>;
export type PublishedHelpline = Extract<Helpline, {status: 'published'}>;
export type State = z.infer<typeof stateSchema>;
export type District = z.infer<typeof districtSchema>;
export type City = z.infer<typeof citySchema>;
export type DirectoryData = z.infer<typeof datasetSchema>;

export interface Organization {
  source: 'google-places';
  placeId: string;
  name: string;
  address?: string;
  phone?: string;
  website?: string;
  mapsUrl?: string;
  businessStatus?: 'operational' | 'temporarily-closed' | 'permanently-closed';
  attributions: readonly {name: string; url?: string}[];
}

export type SearchResult =
  | {kind: 'category'; record: Category}
  | {kind: 'helpline'; record: PublishedHelpline};

export type ApiResponse<T> =
  | {ok: true; data: T}
  | {ok: false; error: {code: string; message: string}};

export type PaginatedResponse<T> = ApiResponse<{
  items: readonly T[];
  nextPageToken: string | null;
}>;
