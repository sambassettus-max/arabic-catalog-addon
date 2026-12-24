# Arabic Catalog Addon for Stremio (Legal)

Catalog and metadata only. No scrapers, no stream handler, no getStreams.
Categories: Arabic movies/series, Ramadan, Turkish dubbed, anime, Asian series, foreign movies, All.
Data: curated IMDb IDs enriched via Cinemeta metadata; TMDB/OMDB keys optional.

## Run
npm install && npm run build && npm start
Manifest: http://localhost:7000/manifest.json

## Static install
A static catalog-only build is published under static/ (manifest.json + catalog JSON),
served via jsDelivr from GitHub. Clicking an item uses Stremio's Cinemeta metadata.

## Deploy the Node version (search + custom meta)
Render: New Web Service -> connect this repo -> build `npm install && npm run build`, start `npm start`.
Railway: New Project -> Deploy from GitHub repo (railway.json is included).
After deploy, install `https://<domain>/manifest.json` in Stremio instead of the static jsDelivr link.
Note: Render free web services may ask for a card; Railway trial credit is limited.

## Providers
Metadata providers are pluggable via `src/providers/` (Cinemeta always on; TMDB/OMDB
activate when `TMDB_API_KEY` / `OMDB_API_KEY` are set). Select with `PROVIDERS=cinemeta,tmdb,omdb`.
Providers supply metadata only — no streams, no scraping.

## Run locally
npm install && npm run build && npm test && npm start
Manifest: http://localhost:7000/manifest.json

## Run on a VPS (no credit card beyond the VPS itself)
1. Install Node 20+ on the VPS.
2. git clone https://github.com/sambassettus-max/arabic-catalog-addon.git && cd arabic-catalog-addon
3. npm install && npm run build
4. Create a systemd unit running `node dist/index.js` with PORT=7000 and PUBLIC_URL=https://your-domain
5. Put nginx/Caddy in front for HTTPS (Caddy: `your-domain { reverse_proxy localhost:7000 }`).
6. Install in Stremio: https://your-domain/manifest.json
