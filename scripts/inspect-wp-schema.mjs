import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/wordpress-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== SCHEMA & CANONICAL CHECK ON /wordpress-seo-services/ ===');
const canonical = $('link[rel="canonical"]').attr('href');
console.log('Canonical URL:', canonical);

const scripts = $('script[type="application/ld+json"]');
console.log(`Found ${scripts.length} JSON-LD script(s).`);

scripts.each((i, el) => {
  const json = JSON.parse($(el).html() || '{}');
  console.log(`\nScript ${i + 1} structure:`);
  if (json['@graph']) {
    console.log('@graph contains types:');
    json['@graph'].forEach((node, idx) => {
      console.log(`  [${idx + 1}] Type: ${node['@type']} | @id: ${node['@id'] || 'none'}`);
      if (node['@type'] === 'WebPage') {
        console.log('      speakable present:', !!node.speakable);
        console.log('      datePublished:', node.datePublished);
        console.log('      dateModified:', node.dateModified);
      }
    });
  } else {
    console.log('Single entity:', json['@type']);
  }
});

