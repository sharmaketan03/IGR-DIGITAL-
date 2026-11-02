import fs from 'fs';

const html = fs.readFileSync('./out/shopify-seo-services/index.html', 'utf8');

const canMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
console.log('Canonical tag in out/shopify-seo-services/index.html:');
console.log(canMatch ? canMatch[0] : 'None');

const scriptMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
console.log('Found', scriptMatches.length, 'LD+JSON scripts.');
for (let i = 0; i < scriptMatches.length; i++) {
  try {
    const parsed = JSON.parse(scriptMatches[i][1]);
    console.log(`Script ${i + 1}:`, parsed['@type'] || (parsed['@graph'] ? '@graph (' + parsed['@graph'].map(g => g['@type']).join(', ') + ')' : 'unknown'));
  } catch(e) {
    console.log(`Script ${i + 1} parse error`);
  }
}

