import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/shopify-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== IMAGES WITHOUT LAZY ===');
$('img').each((idx, el) => {
  const src = $(el).attr('src') || '';
  const loading = $(el).attr('loading');
  if (loading !== 'lazy') {
    console.log(`[#${idx + 1}] src="${src}" | loading="${loading}" | parent class="${$(el).parent().attr('class')}"`);
  }
});

