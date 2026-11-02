const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Match JSON-LD
const match = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
if (match) {
  const json = JSON.parse(match[1]);
  console.log('=== TASK 8: SCHEMA VALIDATION ===');
  console.log('@context:', json['@context']);
  console.log('@graph node count:', json['@graph'].length);
  json['@graph'].forEach((node, i) => {
    console.log(`\n[Node ${i+1}] Type: ${node['@type']} | @id: ${node['@id']}`);
    console.log('Properties present:', Object.keys(node).join(', '));
  });
}

// Check RDFa
const rdfaMatches = html.match(/\b(typeof|vocab|resource|prefix)\s*=\s*"[^"]*"/gi) || [];
console.log('\n=== RDFa Markup in page ===');
console.log('Total RDFa attributes detected:', rdfaMatches.length);
rdfaMatches.forEach(r => console.log(' ->', r));

