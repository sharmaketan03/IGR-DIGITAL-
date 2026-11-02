import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/case-studies/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== CASE STUDIES FAQ AUDIT ===');
$('h3[id^="faq-"]').each((i, el) => {
  const q = $(el).text().trim();
  // Find answer text in next sibling or parent accordion
  const ansEl = $(el).closest('div').find('p, [id^="faq-answer-"]').first();
  const a = ansEl.text().trim();
  const wc = a.split(/\s+/).filter(Boolean).length;
  console.log(`\nQ${i+1} (${q}):\n  Answer length: ${wc} words\n  Text: "${a.slice(0, 100)}..."`);
});

