import { LRUCache } from 'lru-cache';
import { config } from '../config';
export const cache = new LRUCache<string, object>({ max: 500, ttl: config.cacheTtl * 1000 });
export const metaCache = new LRUCache<string, object>({ max: 1000, ttl: config.cacheTtl * 1000 });
