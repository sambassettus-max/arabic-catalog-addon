import { test } from 'node:test';
import assert from 'node:assert';
import { manifest } from '../src/manifest';
import { data } from '../src/data';
test('manifest shape', () => {
  assert.ok(manifest.id && manifest.version && manifest.name);
  assert.deepEqual(manifest.resources, ['catalog', 'meta']);
  assert.ok(!manifest.resources.includes('stream' as never));
  assert.equal(manifest.catalogs.length, 9);
  for (const c of manifest.catalogs) assert.ok(['movie', 'series'].includes(c.type) && c.id && c.name);
});
test('all catalog item ids are IMDb tt ids', () => {
  for (const cat of data.catalogs) {
    assert.ok(cat.items.length > 0, cat.id);
    const ids = new Set<string>();
    for (const i of cat.items) {
      assert.match(i.id, /^tt\d+$/, `${cat.id} ${i.id}`);
      assert.equal(i.type, cat.type);
      assert.ok(!ids.has(i.id), `duplicate ${i.id} in ${cat.id}`);
      ids.add(i.id);
    }
  }
});
