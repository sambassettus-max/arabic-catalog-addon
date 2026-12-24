import { data } from '../data';
import { dedup } from '../utils/dedup';
export function getCatalog(type: string, id: string, search?: string) {
  const cat = data.catalogs.find(c => c.type === type && c.id === id);
  if (!cat) return null;
  let items = dedup(cat.items);
  if (search) { const q = search.toLowerCase(); items = items.filter(i => i.name.toLowerCase().includes(q)); }
  return { metas: items.map(i => ({ id: i.id, type: i.type, name: i.name, poster: i.poster, background: i.background, releaseInfo: i.releaseInfo, imdbRating: i.imdbRating, description: i.description, genres: i.genres })) };
}
