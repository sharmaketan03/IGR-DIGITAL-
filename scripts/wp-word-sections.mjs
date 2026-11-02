import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/wordpress-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== WORDS-PER-SECTION FOR /wordpress-seo-services/ ===');
const main = $('main');
const totalMainText = main.text().replace(/\s+/g, ' ').trim();
console.log(`Total <main> text: ${totalMainText.length} chars | ${totalMainText.split(/\s+/).length} words\n`);

const sections = [];
$('main section').each((idx, el) => {
  const id = $(el).attr('id') || 'no-id';
  const heading = $(el).find('h1, h2, h3').first().text().replace(/\s+/g, ' ').trim() || '(No heading)';
  const text = $(el).text().replace(/\s+/g, ' ').trim();
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  sections.push({ index: idx + 1, id: `#${id}`, heading: heading.slice(0, 55), words });
});

console.table(sections);

