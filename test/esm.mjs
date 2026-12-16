import { describe, it } from 'node:test';
import assert from 'node:assert';
import matter, { language, read, stringify, test } from '../index.js';
import * as ns from '../index.js';

describe('ESM imports', function() {
  it('should export the main function as the default', function() {
    assert.deepStrictEqual(matter('---\ntitle: Home\n---').data, { title: 'Home' });
  });

  it('should export the static methods by name', function() {
    const methods = { language, read, stringify, test };
    for (const [name, method] of Object.entries(methods)) {
      assert.strictEqual(typeof method, 'function');
      assert.strictEqual(method, matter[name]);
      assert.strictEqual(method, ns[name]);
    }
  });
});
