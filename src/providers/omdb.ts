import { config } from '../config';
import { fetchJson } from '../utils/http';
import type { MetadataProvider } from './types';
import type { ContentType } from '../types';
// Optional: enabled only when OMDB_API_KEY is set.
export const omdbProvider: MetadataProvider = {
  name: 'omdb',
  get enabled() { return Boolean(config.omdbApiKey); },
  async fetchMeta(_type: ContentType, imdbId: string) {
    if (!config.omdbApiKey) return null;
    const data = await fetchJson(`https://www.omdbapi.com/?i=${imdbId}&apikey=${config.omdbApiKey}`) as Record<string, unknown>;
    return data.Response === 'True' ? { omdb: data } : null;
  },
};
