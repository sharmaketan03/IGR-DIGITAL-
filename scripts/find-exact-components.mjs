import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/wordpress-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== MISSING ID HEADINGS AND THEIR SURROUNDING HTML ===');
$('h1, h2, h3, h4, h5, h6').each((_, el) => {
  const id = $(el).attr('id');
  if (!id) {
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    console.log(`Tag: <${el.name}> | Class: "${$(el).attr('class')}" | Text: "${text}"`);
    console.log(`  Section: <${$(el).closest('section').prop('tagName')}> id="${$(el).closest('section').attr('id')}" class="${$(el).closest('section').attr('class')?.slice(0, 50)}"`);
  }
});

