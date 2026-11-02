const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Match input, select, textarea
const fieldRegex = /<(input|select|textarea)([^>]*)>/gi;
let match;
const fields = [];

while ((match = fieldRegex.exec(html)) !== null) {
  const tag = match[1];
  const attrs = match[2];
  const type = (attrs.match(/type="([^"]*)"/) || [])[1] || (tag === 'textarea' ? 'textarea' : tag === 'select' ? 'select' : 'text');
  const name = (attrs.match(/name="([^"]*)"/) || [])[1] || 'NONE';
  const id = (attrs.match(/id="([^"]*)"/) || [])[1] || 'NONE';
  const ariaLabel = (attrs.match(/aria-label="([^"]*)"/) || [])[1] || 'NONE';
  const ariaLabelledBy = (attrs.match(/aria-labelledby="([^"]*)"/) || [])[1] || 'NONE';
  const autocomplete = (attrs.match(/autocomplete="([^"]*)"/) || [])[1] || 'NONE';
  const placeholder = (attrs.match(/placeholder="([^"]*)"/) || [])[1] || 'NONE';
  
  // Check if there is an explicit <label for="id"> in html
  let hasLabelFor = false;
  if (id !== 'NONE') {
    const labelForRegex = new RegExp(`<label[^>]*for=["']${id}["']`, 'i');
    hasLabelFor = labelForRegex.test(html);
  }
  
  fields.push({ tag, type, name, id, ariaLabel, ariaLabelledBy, hasLabelFor, autocomplete, placeholder, full: match[0] });
}

console.log('=== TASK 6: FORM FIELDS INVENTORY (' + fields.length + ' fields) ===');
fields.forEach((f, i) => {
  console.log(`[${i+1}] <${f.tag}> type="${f.type}" name="${f.name}" id="${f.id}" labelFor=${f.hasLabelFor} aria-label="${f.ariaLabel}" auto="${f.autocomplete}" placeholder="${f.placeholder}"`);
});

