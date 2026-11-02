const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Match all scripts in raw HTML
const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let match;
const scripts = [];

while ((match = scriptRegex.exec(html)) !== null) {
  const attrs = match[1];
  const body = match[2];
  const srcMatch = attrs.match(/src="([^"]+)"/);
  const src = srcMatch ? srcMatch[1] : 'inline';
  const typeMatch = attrs.match(/type="([^"]+)"/);
  const type = typeMatch ? typeMatch[1] : 'text/javascript';
  const isAsync = /\basync\b/i.test(attrs);
  const isDefer = /\bdefer\b/i.test(attrs);
  
  // Is it in <head>?
  const headEndIndex = html.indexOf('</head>');
  const isInHead = match.index < headEndIndex;
  
  // Render-blocking if in head, not async, not defer, not json
  const isRenderBlocking = isInHead && src !== 'inline' && !isAsync && !isDefer && type !== 'application/ld+json';
  
  scripts.push({
    index: scripts.length + 1,
    src,
    type,
    isInHead,
    isAsync,
    isDefer,
    isRenderBlocking,
    tag: match[0].substring(0, 120)
  });
}

console.log('=== TASK 7: SCRIPTS AUDIT (Total: ' + scripts.length + ') ===');
const renderBlocking = scripts.filter(s => s.isRenderBlocking);
console.log('Render-blocking scripts detected in <head>:', renderBlocking.length);
renderBlocking.forEach(s => {
  console.log(` -> BLOCKING: src="${s.src}" inHead=${s.isInHead} async=${s.isAsync} defer=${s.isDefer}`);
});

console.log('\nAll scripts list:');
scripts.forEach(s => {
  console.log(`[${s.index}] inHead: ${s.isInHead} | async: ${s.isAsync} | defer: ${s.isDefer} | type: ${s.type} | src: ${s.src}`);
});

