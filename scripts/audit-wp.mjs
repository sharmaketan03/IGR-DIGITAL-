import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/wordpress-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== AUDIT OF /wordpress-seo-services/ ===');

// Headings check
const headings = $('h1, h2, h3, h4, h5, h6');
console.log(`Total headings across page: ${headings.length}`);
let withId = 0;
let withoutId = 0;
headings.each((i, el) => {
  const tag = el.name;
  const id = $(el).attr('id');
  const text = $(el).text().replace(/\s+/g, ' ').trim();
  const inMain = $(el).closest('main').length > 0;
  const inHeader = $(el).closest('header, nav').length > 0;
  const inFooter = $(el).closest('footer').length > 0;
  if (id) withId++; else withoutId++;
  if (!id || inHeader || inFooter) {
    console.log(`[${tag}] id="${id || 'NONE'}" | inMain=${inMain} | inHeader=${inHeader} | inFooter=${inFooter} | text="${text.slice(0, 60)}"`);
  }
});
console.log(`Headings with ID: ${withId} / ${headings.length} (${Math.round(withId/headings.length*100)}%)`);

// Images check
console.log('\n=== IMAGES IN /wordpress-seo-services/ ===');
const imgs = $('img');
console.log(`Total images: ${imgs.length}`);
imgs.each((i, el) => {
  const src = $(el).attr('src') || '';
  const isModern = /\.webp|\.avif|\.svg/i.test(src) || src.includes('fm=webp') || src.includes('fm=avif');
  const loading = $(el).attr('loading');
  const w = $(el).attr('width');
  const h = $(el).attr('height');
  const alt = $(el).attr('alt');
  const inMain = $(el).closest('main').length > 0;
  console.log(`Img #${i+1}: src="${src}" | modern=${isModern} | loading=${loading} | ${w}x${h} | alt="${alt || 'NONE'}" | inMain=${inMain}`);
});

