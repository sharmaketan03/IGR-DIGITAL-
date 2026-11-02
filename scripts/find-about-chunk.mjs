import fs from 'fs';

const html = fs.readFileSync('out/about/index.html', 'utf8');
const chunks = html.match(/_next\/static\/chunks\/[^"']+/g) || [];
console.log('Chunks in about page:');
console.log(chunks);

