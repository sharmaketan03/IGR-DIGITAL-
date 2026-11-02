import fs from 'fs';
const audit = JSON.parse(fs.readFileSync('seo-audit.json', 'utf8'));

const nonServicePaths = ['/about/', '/contact/', '/case-studies/'];
const rows = audit.filter(a => nonServicePaths.includes(a.path));
console.table(rows.map(r => ({
  path: r.path,
  canonicalMatch: r.canonicalMatch,
  titleLen: r.titleLength,
  descLen: r.metaDescLength,
  h1: r.h1Count,
  wordsMain: r.wordsInMain,
  jsonLdTypes: r.jsonLdTypes || '(none)',
  images: r.images
})));

