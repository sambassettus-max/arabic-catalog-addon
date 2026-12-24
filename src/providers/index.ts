import { cinemetaProvider } from './cinemeta';
import { tmdbProvider } from './tmdb';
import { omdbProvider } from './omdb';
import type { MetadataProvider } from './types';
const ALL: MetadataProvider[] = [cinemetaProvider, tmdbProvider, omdbProvider];
/** Active providers, selectable via PROVIDERS env (comma-separated). Default: all enabled. */
export function activeProviders(): MetadataProvider[] {
  const wanted = (process.env.PROVIDERS || '').split(',').map(s => s.trim()).filter(Boolean);
  return ALL.filter(p => p.enabled && (wanted.length === 0 || wanted.includes(p.name)));
}
export type { MetadataProvider };
