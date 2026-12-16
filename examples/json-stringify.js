const matter = require('..');

const file1 = matter([
  '---json',
  '{',
  '  "name": "gray-matter"',
  '}',
  '---',
  'This is content'
].join('\n'));

console.log('/* stringified to YAML, from JSON front-matter */');
console.log(file1.stringify({}, {language: 'yaml'}));

const file2 = matter([
  '---',
  'title: Home',
  '---',
  'This is content'
].join('\n'));

console.log('/* stringified JSON, from YAML front-matter */');
console.log(file2.stringify({}, {language: 'json', spaces: 2}));
