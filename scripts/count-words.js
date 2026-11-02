const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Strip styles, scripts, SVG, comments, and tags
let text = html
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

const words = text.split(/\s+/).filter(Boolean);
console.log('Total visible words in raw HTML (stripped):', words.length);

// Count words per major section in out/ecommerce-seo-services/index.html
const sectionRegex = /<(section|header|footer|div\s+id="[^"]*")[^>]*>([\s\S]*?)<\/\1>/gi;
// Or let's inspect the sections in ecommerceSeo.ts
const ecomData = require('../components/Data/services/ecommerceSeo.ts');
console.log('Done measuring raw HTML word count.');

