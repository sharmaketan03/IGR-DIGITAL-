import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/shopify-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== WORD COUNT BREAKDOWN FOR /shopify-seo-services/ ===');

// Total body words
const bodyText = $('body').text().replace(/\s+/g, ' ').trim();
const bodyWords = bodyText ? bodyText.split(/\s+/).length : 0;
console.log(`Total <body> text length: ${bodyText.length} chars | ${bodyWords} words`);

// Main words
const mainText = $('main').text().replace(/\s+/g, ' ').trim();
const mainWords = mainText ? mainText.split(/\s+/).length : 0;
console.log(`Total <main> text length: ${mainText.length} chars | ${mainWords} words`);

// By tag inside main
const pWords = $('main p').map((_, el) => $(el).text()).get().join(' ').replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
const liWords = $('main li').map((_, el) => $(el).text()).get().join(' ').replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
const headingWords = $('main h1, main h2, main h3, main h4, main h5, main h6').map((_, el) => $(el).text()).get().join(' ').replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
const spanWords = $('main span').map((_, el) => $(el).text()).get().join(' ').replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean).length;
const buttonWords = $('main button, main a').map((_, el) => $(el).text()).get().join(' ').replace(/\s+/g, ' ').trim().split(/\s+/).filter(Boolean).length;

console.log(`Words in <p>: ${pWords}`);
console.log(`Words in <li>: ${liWords}`);
console.log(`Words in headings (<h1..h6>): ${headingWords}`);
console.log(`Words in <span>: ${spanWords}`);
console.log(`Words in interactive (<button>, <a>): ${buttonWords}`);

// By section in main
console.log('\n--- By Section / Component in <main> ---');
$('main > section, main > div').each((idx, el) => {
  const secId = $(el).attr('id') || $(el).attr('class') || `item-${idx}`;
  const text = $(el).text().replace(/\s+/g, ' ').trim();
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  console.log(`[${idx + 1}] ID/Class: ${secId.slice(0, 40)} -> ${words} words`);
});

