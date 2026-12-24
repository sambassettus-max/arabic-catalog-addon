import { fetchJson } from './http';
import { metaCache } from './cache';
import type { ContentType } from '../types';
// Metadata enrichment via Cinemeta (official Stremio metadata service). TMDB/OMDB keys optional.
export async function fetchMeta(type: ContentType, id: string): Promise<unknown> {
  const key = `${type}:${id}`;
  const hit = metaCache.get(key);
  if (hit) return hit;
  const data = await fetchJson(`https://v3-cinemeta.strem.io/meta/${type}/${id}.json`) as { meta?: unknown };
  const meta = data.meta ?? null;
  if (meta) metaCache.set(key, meta);
  return meta;
}
