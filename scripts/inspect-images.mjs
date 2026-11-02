import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('./out/shopify-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== ALL IMAGES IN /shopify-seo-services/ ===');
$('img').each((i, el) => {
  const src = $(el).attr('src');
  const loading = $(el).attr('loading');
  const w = $(el).attr('width');
  const h = $(el).attr('height');
  console.log(`${i + 1}. src=${src} | loading=${loading} | ${w}x${h}`);
});

