const fs = require('fs');
const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');
const p = html.match(/property="([^"]+)"/g) || [];
console.log(p);

