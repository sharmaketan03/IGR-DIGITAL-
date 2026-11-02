import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/case-studies/index.html', 'utf8');
const $ = cheerio.load(html);

const mainText = $('main').text().toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
const words = mainText.split(/\s+/).filter(w => w.length > 3);

const stopWords = new Set(['this', 'that', 'with', 'from', 'your', 'have', 'more', 'what', 'will', 'these', 'their', 'when', 'which', 'about', 'some', 'into', 'most', 'over', 'after', 'month', 'across', 'real', 'google', 'rank', 'traffic']);

const freq = {};
words.forEach(w => {
  if (!stopWords.has(w)) {
    freq[w] = (freq[w] || 0) + 1;
  }
});

const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 15);
console.log('Top 15 terms in <main> on /case-studies/:');
console.table(sorted.map(([term, count]) => ({ term, count, density: ((count / words.length) * 100).toFixed(2) + '%' })));

