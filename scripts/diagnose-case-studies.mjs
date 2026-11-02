import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/case-studies/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== DIAGNOSIS OF /case-studies/ PAGE ===');

// 1. Meta Description & Canonical
const title = $('title').text();
const metaDesc = $('meta[name="description"]').attr('content') || '';
const canonical = $('link[rel="canonical"]').attr('href') || '';
console.log(`Title (${title.length} chars): "${title}"`);
console.log(`Meta Desc (${metaDesc.length} chars): "${metaDesc}"`);
console.log(`Canonical: "${canonical}"`);

// 2. Schema
const scripts = $('script[type="application/ld+json"]');
console.log(`\nJSON-LD scripts count: ${scripts.length}`);

// 3. Headings
const headings = $('h1, h2, h3, h4, h5, h6');
console.log(`\nHeadings count: ${headings.length}`);
headings.each((i, el) => {
  const id = $(el).attr('id');
  const text = $(el).text().replace(/\s+/g, ' ').trim();
  const inMain = $(el).closest('main').length > 0;
  console.log(`[${el.name}] inMain=${inMain} | id="${id || 'NONE'}" | text="${text.slice(0, 70)}"`);
});

// 4. Images
const imgs = $('img');
console.log(`\nImages count: ${imgs.length}`);
let modernCount = 0;
let missingDimCount = 0;
let missingLazyCount = 0;
imgs.each((i, el) => {
  const src = $(el).attr('src') || '';
  const w = $(el).attr('width');
  const h = $(el).attr('height');
  const loading = $(el).attr('loading');
  const alt = $(el).attr('alt');
  const dataNimg = $(el).attr('data-nimg');
  const isModern = /\.webp|\.avif|\.svg/i.test(src) || src.includes('fm=webp') || src.includes('fm=avif');
  if (isModern) modernCount++;
  if (!w || !h) {
    if (dataNimg !== 'fill') missingDimCount++;
  }
  if (i > 1 && loading !== 'lazy') missingLazyCount++;
  console.log(`Img #${i+1}: src="${src}" | modern=${isModern} | ${w}x${h} | loading="${loading}" | alt="${alt}" | data-nimg="${dataNimg}"`);
});

console.log(`\nModern: ${modernCount}/${imgs.length} (${Math.round(modernCount/imgs.length*100)}%)`);
console.log(`Missing dimensions: ${missingDimCount}`);
console.log(`Missing lazy: ${missingLazyCount}`);

