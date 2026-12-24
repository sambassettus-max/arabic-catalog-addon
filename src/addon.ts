import express from 'express';
import { manifest } from './manifest';
import { getCatalog } from './handlers/catalog';
import { getMeta } from './handlers/meta';
import { cache, metaCache } from './utils/cache';
import { logger } from './utils/logger';

export function createApp() {
  const app = express();
  app.use((req, res, next) => { res.setHeader('Access-Control-Allow-Origin', '*'); next(); });
  app.get('/manifest.json', (_req, res) => res.json(manifest));
  app.get('/health', (_req, res) => res.json({ status: 'ok', catalogs: manifest.catalogs.length }));
  app.get('/cache/stats', (_req, res) => res.json({ catalogCache: cache.size, metaCache: metaCache.size }));
  app.post('/cache/clear', (_req, res) => { cache.clear(); metaCache.clear(); res.json({ cleared: true }); });
  app.get('/catalog/:type/:id.json', (req, res) => {
    const out = getCatalog(req.params.type, req.params.id);
    return out ? res.json(out) : res.status(404).json({ metas: [] });
  });
  app.get('/catalog/:type/:id/search=:search.json', (req, res) => {
    const out = getCatalog(req.params.type, req.params.id, decodeURIComponent(req.params.search));
    return out ? res.json(out) : res.status(404).json({ metas: [] });
  });
  app.get('/meta/:type/:id.json', async (req, res) => {
    try { const out = await getMeta(req.params.type, req.params.id); return out ? res.json(out) : res.status(404).json({}); }
    catch (e) { logger.error(e); return res.status(502).json({}); }
  });
  return app;
}
