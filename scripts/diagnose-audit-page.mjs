import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/free-website-audit-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== DIAGNOSIS OF /free-website-audit-services/ ===');

// 1. Meta & Canonical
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
  console.log(`[${el.name}] id="${id || 'NONE'}" -> "${text.slice(0, 70)}"`);
});

// 4. Forms & Inputs
console.log('\n=== FORM INPUTS ===');
$('input, textarea, select, button').each((i, el) => {
  const tag = el.name;
  const type = $(el).attr('type');
  const name = $(el).attr('name');
  const id = $(el).attr('id');
  const placeholder = $(el).attr('placeholder');
  const ariaLabel = $(el).attr('aria-label');
  const hasLabel = id ? $(`label[for="${id}"]`).length > 0 : false;
  console.log(`[${tag}] type="${type}" name="${name}" id="${id}" label="${hasLabel ? 'LABEL_TAG' : ariaLabel || 'NONE'}" ph="${placeholder}"`);
});

// 5. Images
console.log('\n=== IMAGES ===');
$('img').each((i, el) => {
  const src = $(el).attr('src');
  const alt = $(el).attr('alt');
  const w = $(el).attr('width');
  const h = $(el).attr('height');
  const loading = $(el).attr('loading');
  const isModern = /\.webp|\.avif|\.svg/i.test(src || '');
  console.log(`Img #${i+1}: src="${src}" | modern=${isModern} | ${w}x${h} | loading="${loading}" | alt="${alt}"`);
});

