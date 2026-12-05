import assert from 'assert';
import * as ns from '../index.js';
import matter from '../index.js';

describe('ESM import', function() {
  it('should expose the main function as the default export', function() {
    assert.equal(typeof matter, 'function');
    assert.deepEqual(matter('---\ntitle: Home\n---\nContent').data, {title: 'Home'});
  });

  it('should expose static methods as named exports', function() {
    assert.equal(ns.stringify, matter.stringify);
    assert.equal(ns.read, matter.read);
    assert.equal(ns.test, matter.test);
    assert.equal(ns.language, matter.language);
  });
});
