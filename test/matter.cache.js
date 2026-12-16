'use strict';

var { beforeEach, describe, it } = require('node:test');
var assert = require('assert');
var matter = require('..');

describe('.cache', function() {
  beforeEach(function() {
    matter.clearCache();
  });

  it('should throw on every call when front matter is invalid', function() {
    var input = '---\ntitle: "Hello"\n  title: "Hello" and then some\n---\nBody';
    assert.throws(function() { matter(input); });
    assert.throws(function() { matter(input); });
    assert.deepStrictEqual(Object.keys(matter.cache), []);
  });

  it('should use the raw input as the cache key', function() {
    var input = '---\ntitle: Home\n---\nBody';
    matter(input);
    assert.deepStrictEqual(Object.keys(matter.cache), [input]);
    assert.deepStrictEqual(matter(input).data, { title: 'Home' });
    assert.strictEqual(matter(input).content, 'Body');
  });

  it('should not cache when options are passed', function() {
    matter('---\ntitle: Home\n---\nBody', {});
    assert.deepStrictEqual(Object.keys(matter.cache), []);
  });

  it('should return the raw front-matter block on a cache hit', function() {
    var fixture = '---\ntitle: Cached\n---\nbody';

    assert.equal(matter(fixture).matter, '\ntitle: Cached');
    assert.equal(matter(fixture).matter, '\ntitle: Cached');
  });

  it('should return the language on a cache hit', function() {
    var fixture = '---json\n{"title": "Cached"}\n---\nbody';

    assert.equal(matter(fixture).language, 'json');
    assert.equal(matter(fixture).language, 'json');
  });

  it('should return a working stringify method on a cache hit', function() {
    var fixture = '---\ntitle: Cached\n---\nbody';
    var expected = matter.stringify(fixture);

    matter.clearCache();
    matter(fixture);

    assert.equal(typeof matter(fixture).stringify, 'function');
    assert.equal(matter(fixture).stringify(), expected);
  });

  it('should return the same enumerable properties on a cache hit', function() {
    var input = '---\ntitle: Home\n---\nBody';
    assert.deepStrictEqual(Object.keys(matter(input)), Object.keys(matter(input)));
  });

  it('should stringify changes made to a cached file', function() {
    var input = '---\ntitle: Home\n---\nBody';
    matter(input);
    var file = matter(input);
    file.content = 'Changed';
    file.data = { title: 'About' };
    assert.strictEqual(file.stringify(), '---\ntitle: About\n---\nChanged\n');
  });

  it('should not change the cached language when a cached file is stringified', function() {
    var input = '---\ntitle: Home\n---\nBody';
    matter(input);
    var language = matter(input).language;
    matter(input).stringify({}, { language: 'json' });
    assert.strictEqual(matter(input).language, language);
  });
});
