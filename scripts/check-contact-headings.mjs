import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/contact/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== CONTACT PAGE HEADINGS ===');
$('h1, h2, h3, h4').each((i, el) => {
  console.log(`[${el.name}] id="${$(el).attr('id') || 'NONE'}" text="${$(el).text().replace(/\s+/g, ' ').trim()}"`);
});

const htmlCS = fs.readFileSync('out/case-studies/index.html', 'utf8');
const $cs = cheerio.load(htmlCS);
console.log('\n=== CASE STUDIES HEADINGS ===');
$cs('h1, h2, h3, h4').each((i, el) => {
  console.log(`[${el.name}] id="${$cs(el).attr('id') || 'NONE'}" text="${$cs(el).text().replace(/\s+/g, ' ').trim()}"`);
});

