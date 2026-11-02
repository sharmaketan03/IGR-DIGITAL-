const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Count total elements
const allTags = html.match(/<[a-zA-Z0-9\-]+(?:\s+[^>]*)?>/g) || [];
console.log('Total DOM elements in out/ HTML:', allTags.length);

// Measure major containers
const containerRegex = /<(header|nav|main|footer|section|div\s+id="[^"]*")[^>]*>([\s\S]*?)<\/\1>/gi;
const containers = [];

// Helper to count elements inside a snippet
function countElements(snippet) {
  const matches = snippet.match(/<[a-zA-Z0-9\-]+(?:\s+[^>]*)?>/g) || [];
  return matches.length;
}

// Check header, footer, and individual sections
const header = (html.match(/<header[^>]*>[\s\S]*?<\/header>/) || [])[0];
const footer = (html.match(/<footer[^>]*>[\s\S]*?<\/footer>/) || [])[0];
console.log('<header> DOM elements:', header ? countElements(header) : 0);
console.log('<footer> DOM elements:', footer ? countElements(footer) : 0);

// Check sections
const sections = html.match(/<section[^>]*>[\s\S]*?<\/section>/gi) || [];
console.log(`Found ${sections.length} <section> elements.`);
sections.forEach((sec, idx) => {
  const id = (sec.match(/id="([^"]+)"/) || [])[1] || 'no-id';
  const heading = (sec.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/) || [])[1] || '';
  const cleanHeading = heading.replace(/<[^>]+>/g, '').trim().substring(0, 40);
  console.log(`Section ${idx+1} [id: ${id}] "${cleanHeading}": ${countElements(sec)} elements`);
});

