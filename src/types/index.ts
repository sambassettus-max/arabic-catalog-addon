export type ContentType = 'movie' | 'series';
export interface CatalogItem { id: string; type: ContentType; name: string; poster?: string; background?: string; releaseInfo?: string; imdbRating?: string; description?: string; genres?: string[]; }
export interface Catalog { id: string; type: ContentType; name: string; items: CatalogItem[]; }
export interface DataFile { catalogs: Catalog[]; }
