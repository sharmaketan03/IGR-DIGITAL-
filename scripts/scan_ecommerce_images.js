const fs = require('fs');
const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');

// Find all <img> tags
const imgRegex = /<img\b([^>]*)>/gi;
let match;
const images = [];

while ((match = imgRegex.exec(html)) !== null) {
  const attrs = match[1];
  const src = (attrs.match(/src="([^"]+)"/i) || attrs.match(/src='([^']+)'/i) || [])[1] || '';
  const alt = (attrs.match(/alt="([^"]*)"/i) || attrs.match(/alt='([^']*)'/i) || [])[1];
  const width = (attrs.match(/width="?([0-9]+)"?/i) || [])[1];
  const height = (attrs.match(/height="?([0-9]+)"?/i) || [])[1];
  const loading = (attrs.match(/loading="([^"]+)"/i) || attrs.match(/loading='([^']+)'/i) || [])[1];
  const isWebp = /\.webp($|\?)/i.test(src) || src.includes('fm=webp') || src.includes('format=webp');
  const isSvg = /\.svg($|\?)/i.test(src);

  images.push({
    src,
    alt: alt !== undefined ? alt : 'MISSING',
    width: width || 'MISSING',
    height: height || 'MISSING',
    loading: loading || 'MISSING',
    isModern: isWebp || isSvg
  });
}

console.log('Total <img> on ecommerce-seo-services:', images.length);
console.log('Images missing width or height:', images.filter(img => img.width === 'MISSING' || img.height === 'MISSING').length);
console.log('Images missing loading (below the fold):', images.filter(img => img.loading === 'MISSING').length);
console.log('Modern format ratio:', images.filter(img => img.isModern).length + '/' + images.length);

images.forEach((img, i) => {
  console.log(`[${i+1}] modern? ${img.isModern} | w:${img.width} h:${img.height} | load:${img.loading} | alt:"${img.alt}" | src: ${img.src}`);
});

