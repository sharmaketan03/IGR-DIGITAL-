import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/free-website-audit-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('Forms count:', $('form').length);
$('form').each((idx, form) => {
  console.log(`\nForm #${idx+1}: id="${$(form).attr('id')}" class="${$(form).attr('class')}" action="${$(form).attr('action')}"`);
  $(form).find('input, select, textarea, button').each((i, el) => {
    const id = $(el).attr('id');
    const name = $(el).attr('name');
    const type = $(el).attr('type') || el.name;
    const ph = $(el).attr('placeholder');
    console.log(`  [${el.name}] type="${type}" name="${name}" id="${id}" ph="${ph}"`);
  });
});

