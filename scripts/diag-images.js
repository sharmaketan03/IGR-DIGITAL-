const fs = require('fs');

const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Match all img tags
const imgRegex = /<img[^>]*>/gi;
let match;
const images = [];

while ((match = imgRegex.exec(html)) !== null) {
  const tag = match[0];
  const src = (tag.match(/src="([^"]*)"/) || [])[1] || '';
  const alt = (tag.match(/alt="([^"]*)"/) || [])[1];
  const width = (tag.match(/width="([^"]*)"/) || [])[1];
  const height = (tag.match(/height="([^"]*)"/) || [])[1];
  const loading = (tag.match(/loading="([^"]*)"/) || [])[1] || 'missing';
  
  // Format check
  let format = 'unknown';
  if (src.endsWith('.webp') || src.includes('.webp') || src.includes('fm=webp')) format = 'webp';
  else if (src.endsWith('.svg') || src.includes('.svg')) format = 'svg';
  else if (src.endsWith('.png') || src.includes('.png')) format = 'png';
  else if (src.endsWith('.jpg') || src.includes('.jpg') || src.endsWith('.jpeg')) format = 'jpeg';
  else if (src.endsWith('.ico')) format = 'ico';

  // Above the fold check (e.g. hero section, header)
  const isAboveTheFold = images.length < 5;

  images.push({ index: images.length + 1, src, format, isAboveTheFold, loading, alt, width, height });
}

console.log('=== TASK 5: IMAGE AUDIT (Total: ' + images.length + ') ===');
const modernCount = images.filter(img => img.format === 'webp' || img.format === 'avif').length;
console.log(`Modern formats (webp/avif): ${modernCount}/${images.length} (${Math.round(modernCount / images.length * 100)}%)`);
const svgCount = images.filter(img => img.format === 'svg').length;
console.log(`Vector formats (svg): ${svgCount}/${images.length}`);
const nonModern = images.filter(img => img.format !== 'webp' && img.format !== 'avif' && img.format !== 'svg');
console.log(`Raster non-modern (png/jpg): ${nonModern.length}/${images.length}`);

console.log('\n--- Full Image Inventory ---');
images.forEach(img => {
  console.log(`[${img.index}] ${img.format.toUpperCase()} | loading: ${img.loading} | above-fold: ${img.isAboveTheFold} | alt: "${img.alt}" | src: ${img.src}`);
});

