import 'dotenv/config';
export const config = {
  port: Number(process.env.PORT || 7000),
  publicUrl: process.env.PUBLIC_URL || 'http://localhost:7000',
  cacheTtl: Number(process.env.CACHE_TTL || 3600),
  tmdbApiKey: process.env.TMDB_API_KEY || '',
  omdbApiKey: process.env.OMDB_API_KEY || '',
  logLevel: process.env.LOG_LEVEL || 'info',
  maxRetries: Number(process.env.MAX_RETRIES || 3),
};
