const matter = require('..');

const file = matter([
  '---',
  'foo: bar',
  '---',
  'This is an excerpt.',
  '<!-- sep -->',
  'This is content'
].join('\n'), {excerpt_separator: '<!-- sep -->'});

console.log('/* file object, with excerpt */');
console.log(file);

console.log();
console.log('/* stringified, with excerpt */');
console.log(file.stringify());
