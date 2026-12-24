import { data } from './data';
export const manifest = {
  id: 'community.arabic-catalog',
  version: '1.0.0',
  name: 'Arabic Catalog | الكتالوج العربي',
  description: 'Arabic movies and series catalog with Ramadan, Turkish dubbed, anime and Asian rows. Catalog and metadata only.',
  resources: ['catalog', 'meta'],
  types: ['movie', 'series'],
  idPrefixes: ['tt'],
  catalogs: data.catalogs.map(c => ({ type: c.type, id: c.id, name: c.name, extra: [{ name: 'search', isRequired: false }] })),
  behaviorHints: { configurable: false },
};
