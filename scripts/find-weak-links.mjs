import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/about/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== LINKS ON /about/ PAGE ===');
$('main a').each((i, el) => {
  const href = $(el).attr('href');
  const text = $(el).text().replace(/\s+/g, ' ').trim();
  const ariaLabel = $(el).attr('aria-label');
  console.log(`Link #${i+1}: href="${href}" | text="${text}" | aria-label="${ariaLabel}"`);
});

