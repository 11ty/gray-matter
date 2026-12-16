/*!
 * gray-matter <https://github.com/jonschlinkert/gray-matter>
 *
 * Copyright (c) 2014-2017, Jon Schlinkert.
 * Released under the MIT License.
 */

'use strict';

var { describe, it } = require('node:test');
var assert = require('assert');
var matter = require('..');

// Vinyl exposes `path` and `contents` as prototype accessors.
class File {
  constructor(options) {
    this._options = options;
  }
  get path() {
    return this._options.path;
  }
  get contents() {
    return this._options.contents;
  }
}

describe('vinyl files', function() {
  it('should take a vinyl file', function() {
    var file = new File({path: 'foo', contents: Buffer.from('---\none: two\n---\nbar')});

    var actual = matter(file);
    assert.equal(actual.path, 'foo');
    assert.deepEqual(actual.data, {one: 'two'});
    assert.deepEqual(actual.content, 'bar');
    assert.deepEqual(actual.contents, Buffer.from('---\none: two\n---\nbar'));
  });
});
