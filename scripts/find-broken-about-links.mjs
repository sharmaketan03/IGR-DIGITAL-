import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/about/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== INTERNAL LINKS ON /about/ PAGE ===');
const links = [];
$('a').each((_, el) => {
  const href = $(el).attr('href');
  if (href && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('#')) {
    links.push(href);
  }
});

const unique = [...new Set(links)];
unique.forEach(u => {
  const clean = u.replace(/^\//, '').replace(/\/$/, '');
  const outPath1 = `./out/${clean}/index.html`;
  const outPath2 = `./out/${clean}.html`;
  const exists = clean === '' ? fs.existsSync('./out/index.html') : (fs.existsSync(outPath1) || fs.existsSync(outPath2));
  console.log(`Href: "${u}" -> Exists on disk: ${exists}`);
});

