import type { ContentType } from '../types';
/**
 * Metadata provider interface.
 * Providers supply catalog/metadata enrichment ONLY (titles, posters, descriptions).
 * They must not supply streams or scrape streaming sites.
 */
export interface MetadataProvider {
  readonly name: string;
  readonly enabled: boolean;
  fetchMeta(type: ContentType, imdbId: string): Promise<Record<string, unknown> | null>;
}
