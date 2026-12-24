import { test } from 'node:test';
import assert from 'node:assert';
import { dedup } from '../src/utils/dedup';
import type { CatalogItem } from '../src/types';
const item = (id: string, name: string): CatalogItem => ({ id, type: 'movie', name });
test('dedup removes duplicate ids, keeps first', () => {
  const out = dedup([item('tt1', 'A'), item('tt1', 'A copy'), item('tt2', 'B')]);
  assert.equal(out.length, 2);
  assert.equal(out[0].name, 'A');
});
test('dedup empty input', () => assert.deepEqual(dedup([]), []));
