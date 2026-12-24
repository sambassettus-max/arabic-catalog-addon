import type { CatalogItem } from '../types';
export function dedup(items: CatalogItem[]): CatalogItem[] {
  const seen = new Map<string, CatalogItem>();
  for (const i of items) if (!seen.has(i.id)) seen.set(i.id, i);
  return [...seen.values()];
}
