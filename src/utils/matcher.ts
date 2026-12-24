import { activeProviders } from '../providers';
import { metaCache } from './cache';
import { logger } from './logger';
import type { ContentType } from '../types';
/** Merge metadata from active providers (Cinemeta base, TMDB/OMDB enrichment). Graceful fallback per provider. */
export async function fetchMeta(type: ContentType, id: string): Promise<Record<string, unknown> | null> {
  const key = `${type}:${id}`;
  const hit = metaCache.get(key) as Record<string, unknown> | undefined;
  if (hit) return hit;
  let merged: Record<string, unknown> | null = null;
  for (const provider of activeProviders()) {
    try {
      const meta = await provider.fetchMeta(type, id);
      if (meta) merged = { ...(merged ?? {}), ...meta };
    } catch (e) { logger.warn({ provider: provider.name, err: String(e) }, 'metadata provider failed'); }
  }
  if (merged) metaCache.set(key, merged);
  return merged;
}
