import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/wordpress-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== CHECKING HEADINGS IN HEADER / MEGA MENU / FOOTER ===');
const headerHeadings = $('header h1, header h2, header h3, header h4, header h5, header h6, nav h1, nav h2, nav h3, nav h4, nav h5, nav h6');
console.log('Header / Nav headings count:', headerHeadings.length);
headerHeadings.each((_, el) => {
  console.log(`Header heading: <${el.name}>: "${$(el).text().trim()}"`);
});

const footerHeadings = $('footer h1, footer h2, footer h3, footer h4, footer h5, footer h6');
console.log('Footer headings count:', footerHeadings.length);
footerHeadings.each((_, el) => {
  console.log(`Footer heading: <${el.name}>: "${$(el).text().trim()}"`);
});

