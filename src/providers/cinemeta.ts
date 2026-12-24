import { fetchJson } from '../utils/http';
import type { MetadataProvider } from './types';
import type { ContentType } from '../types';
export const cinemetaProvider: MetadataProvider = {
  name: 'cinemeta',
  enabled: true,
  async fetchMeta(type: ContentType, imdbId: string) {
    const data = await fetchJson(`https://v3-cinemeta.strem.io/meta/${type}/${imdbId}.json`) as { meta?: Record<string, unknown> };
    return data.meta ?? null;
  },
};
