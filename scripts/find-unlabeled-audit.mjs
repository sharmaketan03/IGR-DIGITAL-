import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('out/free-website-audit-services/index.html', 'utf8');
const $ = cheerio.load(html);

console.log('=== UNLABELED INPUTS CHECK ===');
$('input:not([type="hidden"]), select, textarea').each((i, el) => {
  const id = $(el).attr('id');
  const name = $(el).attr('name');
  const type = $(el).attr('type') || el.name;
  const ph = $(el).attr('placeholder');
  const ariaLabel = $(el).attr('aria-label');
  const ariaLabelledby = $(el).attr('aria-labelledby');
  const hasLabel = id ? $(`label[for="${id}"]`).length > 0 : false;
  const isWrappedInLabel = $(el).closest('label').length > 0;
  
  const isLabeled = hasLabel || isWrappedInLabel || !!ariaLabel || !!ariaLabelledby;
  if (!isLabeled) {
    console.log(`[Unlabeled #${i+1}] tag=<${el.name}> type="${type}" name="${name}" id="${id}" placeholder="${ph}"`);
  }
});

