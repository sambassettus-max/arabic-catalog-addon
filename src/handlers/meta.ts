import { fetchMeta } from '../utils/matcher';
import type { ContentType } from '../types';
export async function getMeta(type: string, id: string) {
  const meta = await fetchMeta(type as ContentType, id);
  return meta ? { meta } : null;
}
