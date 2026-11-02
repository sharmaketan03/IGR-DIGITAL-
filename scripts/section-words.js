const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Function to clean text
function countWords(str) {
  const clean = str
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<svg[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  return clean ? clean.split(/\s+/).length : 0;
}

console.log('=== OVERALL HTML WORD COUNT ===');
console.log('Total visible words in full page raw HTML:', countWords(html));

// Measure sections
const sectionMatches = html.match(/<(section|header|footer)[^>]*>[\s\S]*?<\/\1>/gi) || [];
console.log('\n=== BREAKDOWN BY MAJOR HTML CONTAINERS (' + sectionMatches.length + ' containers) ===');
sectionMatches.forEach((s, idx) => {
  const tag = (s.match(/<(section|header|footer)/) || [])[1];
  const id = (s.match(/id="([^"]+)"/) || [])[1] || 'no-id';
  const heading = (s.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/) || [])[1] || '';
  const cleanHeading = heading.replace(/<[^>]+>/g, '').trim().substring(0, 45);
  const words = countWords(s);
  console.log(`[${idx + 1}] <${tag} id="${id}"> - "${cleanHeading || 'No Heading'}": ${words} words`);
});

