import { config } from '../config';
export async function fetchJson(url: string): Promise<unknown> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < config.maxRetries; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'arabic-catalog-addon/1.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) { lastErr = e; await new Promise(r => setTimeout(r, 500 * 2 ** attempt)); }
  }
  throw lastErr;
}
