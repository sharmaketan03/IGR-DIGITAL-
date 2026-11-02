import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/case-studies/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== CASE STUDIES HEADINGS AUDIT ===');
$('h1, h2, h3, h4').each((i, el) => {
  const id = $(el).attr('id');
  const text = $(el).text().replace(/\s+/g, ' ').trim();
  console.log(`[${i+1}] <${el.name}> id="${id || 'NONE'}" -> "${text.slice(0, 65)}"`);
});

