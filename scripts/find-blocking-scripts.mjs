import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/about/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== SCRIPTS IN <HEAD> ===');
$('head script').each((i, el) => {
  const src = $(el).attr('src');
  const asyncAttr = $(el).attr('async') !== undefined;
  const deferAttr = $(el).attr('defer') !== undefined;
  const type = $(el).attr('type');
  if (!asyncAttr && !deferAttr && type !== 'application/ld+json') {
    console.log(`Blocking script: src="${src}" | type="${type}"`);
  }
});

