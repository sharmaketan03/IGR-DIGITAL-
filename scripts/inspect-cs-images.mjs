import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/case-studies/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== IMAGES IN /case-studies/ ===');
$('img').each((i, el) => {
  const src = $(el).attr('src');
  const alt = $(el).attr('alt');
  const w = $(el).attr('width');
  const h = $(el).attr('height');
  const loading = $(el).attr('loading');
  const isModern = /\.webp|\.avif|\.svg/i.test(src) || src.includes('fm=webp');
  console.log(`[${i+1}] src="${src}" | modern=${isModern} | ${w}x${h} | loading="${loading}" | alt="${alt}"`);
});

