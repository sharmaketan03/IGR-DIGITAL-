const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

const headingRegex = /<(h[1-6])([^>]*)>([\s\S]*?)<\/\1>/gi;
let match;
const headings = [];

while ((match = headingRegex.exec(html)) !== null) {
  const level = match[1];
  const attrs = match[2];
  const innerHtml = match[3];
  const idMatch = attrs.match(/id="([^"]+)"/);
  const id = idMatch ? idMatch[1] : null;
  const text = innerHtml.replace(/<[^>]+>/g, '').trim().replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
  
  // Determine location
  const index = match.index;
  const before = html.substring(0, index);
  let location = 'main content';
  if (before.includes('<header') && !before.includes('</header>')) {
    location = 'header/nav';
  } else if (before.includes('<footer') && !before.includes('</footer')) {
    location = 'footer';
  }
  
  headings.push({ level, text, id, location });
}

console.log(`Total headings detected: ${headings.length}`);
console.log(`Headings with ID: ${headings.filter(h => h.id).length}/${headings.length}`);
headings.forEach((h, i) => {
  console.log(`[${i+1}] <${h.level}> [ID: ${h.id || 'NONE'}] (${h.location}) - "${h.text}"`);
});

