import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/case-studies/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== DOM BREAKDOWN FOR /case-studies/ ===');
console.log('Total DOM elements:', $('*').length);

const containers = [
  { name: 'Header & Nav', selector: 'header, nav' },
  { name: 'Case Studies Hero', selector: 'section:has(h1)' },
  { name: 'Case Studies Grid', selector: '#case-studies-grid' },
  { name: 'Universal CTA Banner', selector: 'section:has(#universal-cta)' },
  { name: 'FAQ Section', selector: '#faqs, section:has(#faq)' },
  { name: 'Final Lead Form', selector: 'section:has(#contact-growth-audit)' },
  { name: 'Footer', selector: 'footer' }
];

containers.forEach(c => {
  const el = $(c.selector);
  const count = el.find('*').length;
  console.log(`${c.name.padEnd(25)}: ${count} elements`);
});

