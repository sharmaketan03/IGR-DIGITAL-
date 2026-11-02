const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Find all headings
const hRegex = /<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi;
let match;
const headings = [];

while ((match = hRegex.exec(html)) !== null) {
  const level = match[1];
  const attrs = match[2];
  const text = match[3].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const idMatch = attrs.match(/id=["']([^"']+)["']/i);
  headings.push({
    level: 'h' + level,
    id: idMatch ? idMatch[1] : null,
    text: text.substring(0, 70),
    inHeaderOrFooter: false // will check location
  });
}

console.log('Total headings found:', headings.length);
headings.forEach((h, i) => {
  console.log(`[${i+1}] ${h.level} (id: ${h.id || 'NONE'}): "${h.text}"`);
});

