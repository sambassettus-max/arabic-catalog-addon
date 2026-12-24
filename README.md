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
