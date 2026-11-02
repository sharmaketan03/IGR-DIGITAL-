import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/shopify-seo-services/index.html', 'utf8');
const $ = cheerio.load(html);

const eagerImg = $('img[loading="eager"]');
console.log('Parent of eager img:');
console.log(eagerImg.parent().parent().html()?.slice(0, 500));

