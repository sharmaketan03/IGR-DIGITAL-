const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');
console.log('out/ecommerce-seo-services/index.html file size:', html.length, 'bytes');

// 1. Headings count by level
for (let i = 1; i <= 6; i++) {
  const matches = html.match(new RegExp('<h' + i + '\\b[^>]*>', 'gi')) || [];
  console.log('h' + i + ' count:', matches.length);
}

// 2. Visible word count
let text = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ');
text = text.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ');
text = text.replace(/<svg\b[^<]*(?:(?!<\/svg>)<[^<]*)*<\/svg>/gi, ' ');
text = text.replace(/<[^>]+>/g, ' ');
text = text.replace(/\s+/g, ' ').trim();
const words = text.split(' ').filter(w => w.length > 0);
console.log('Visible words in server HTML:', words.length);

// 3. DOM element count
const allTags = html.match(/<[a-zA-Z][^>]*>/g) || [];
console.log('DOM elements count:', allTags.length);

// 4. Check canonical and og:url
const canonicalMatch = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
const ogUrlMatch = html.match(/<meta\b[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["']/i);
console.log('Canonical link:', canonicalMatch ? canonicalMatch[1] : 'NONE');
console.log('og:url meta:', ogUrlMatch ? ogUrlMatch[1] : 'NONE');

// 5. Check JSON-LD
const jsonLdMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi) || [];
console.log('JSON-LD script blocks count:', jsonLdMatches.length);
jsonLdMatches.forEach((s, idx) => {
  const inner = s.replace(/<script[^>]*>|<\/script>/gi, '');
  try {
    const parsed = JSON.parse(inner);
    console.log(`  Block #${idx+1}: @type = ${parsed['@type'] || (parsed['@graph'] ? '@graph (' + parsed['@graph'].length + ')' : 'unknown')}`);
  } catch (e) {
    console.log(`  Block #${idx+1}: JSON Parse Error: ${e.message}`);
  }
});

