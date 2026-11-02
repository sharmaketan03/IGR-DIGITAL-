import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/shopify-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== SECTIONS INSIDE MAIN ===');
$('main section').each((idx, el) => {
  const secId = $(el).attr('id') || 'no-id';
  const heading = $(el).find('h1, h2, h3').first().text().trim() || 'no-heading';
  const text = $(el).text().replace(/\s+/g, ' ').trim();
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  console.log(`[Section ${idx + 1}] ID: #${secId.padEnd(20)} | Words: ${String(words).padEnd(5)} | Heading: ${heading.slice(0, 50)}`);
});

