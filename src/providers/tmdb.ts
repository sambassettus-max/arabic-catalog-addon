import { config } from '../config';
import { fetchJson } from '../utils/http';
import type { MetadataProvider } from './types';
import type { ContentType } from '../types';
// Optional: enabled only when TMDB_API_KEY is set. Uses TMDB find-by-IMDb endpoint.
export const tmdbProvider: MetadataProvider = {
  name: 'tmdb',
  get enabled() { return Boolean(config.tmdbApiKey); },
  async fetchMeta(_type: ContentType, imdbId: string) {
    if (!config.tmdbApiKey) return null;
    const url = `https://api.themoviedb.org/3/find/${imdbId}?api_key=${config.tmdbApiKey}&external_source=imdb_id`;
    const data = await fetchJson(url) as Record<string, unknown[]>;
    const hit = (data.movie_results?.[0] ?? data.tv_results?.[0]) as Record<string, unknown> | undefined;
    return hit ? { tmdb: hit } : null;
  },
};
