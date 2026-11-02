import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('./out/shopify-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== SCRIPTS IN <HEAD> ===');
$('head script').each((i, el) => {
  const src = $(el).attr('src');
  const asyncAttr = $(el).attr('async') !== undefined;
  const deferAttr = $(el).attr('defer') !== undefined;
  const type = $(el).attr('type');
  console.log({ src, asyncAttr, deferAttr, type });
});

console.log('\n=== IMAGES MISSING LAZY ===');
$('img').each((i, el) => {
  const src = $(el).attr('src');
  const loading = $(el).attr('loading');
  const width = $(el).attr('width');
  const height = $(el).attr('height');
  if (loading !== 'lazy') {
    console.log(`Image without lazy: src=${src}, loading=${loading}, w=${width}, h=${height}`);
  }
});

console.log('\n=== IMAGES NON-MODERN (not webp/avif/svg) ===');
$('img').each((i, el) => {
  const src = $(el).attr('src') || '';
  if (!src.includes('.webp') && !src.includes('.avif') && !src.includes('.svg') && !src.includes('fm=webp')) {
    console.log(`Non-modern image: src=${src}`);
  }
});

