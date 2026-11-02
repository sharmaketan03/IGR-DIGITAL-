import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/wordpress-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

const targets = [
  'Why Industry Leaders Trust Our WordPress SEO',
  'How We Engineer Enterprise Authority for CMS Platforms',
  'Turn High-Intent Searches into Confirmed Customers with Data'
];

targets.forEach(t => {
  $('h1, h2, h3, h4').each((_, el) => {
    if ($(el).text().includes(t)) {
      console.log(`\nFound target "${t}":`);
      console.log('Tag:', el.name);
      console.log('Class:', $(el).attr('class'));
      console.log('Parent classes:', $(el).parent().attr('class'));
      console.log('Grandparent classes:', $(el).parent().parent().attr('class'));
    }
  });
});

