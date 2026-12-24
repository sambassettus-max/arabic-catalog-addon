import { test } from 'node:test';
import assert from 'node:assert';
import { cache, metaCache } from '../src/utils/cache';
test('cache set/get/clear', () => {
  cache.set('k', { v: 1 });
  assert.deepEqual(cache.get('k'), { v: 1 });
  cache.clear();
  assert.equal(cache.get('k'), undefined);
});
test('metaCache is separate', () => {
  metaCache.set('movie:tt0111161', { name: 'x' });
  assert.equal((metaCache.get('movie:tt0111161') as { name: string }).name, 'x');
  metaCache.clear();
});
