import fs from 'fs';

const core = [
  '/',
  '/about/',
  '/contact/',
  '/case-studies/',
  '/services/',
  '/digital-marketing/',
  '/ecommerce-seo-services/',
  '/shopify-seo-agency/',
  '/shopify-seo-services/',
  '/wordpress-seo-services/',
  '/webflow-seo-agency/',
  '/webflow-seo-services/',
  '/link-building-services/',
  '/guest-posting-services/',
  '/digital-pr-services/',
  '/custom-seo-services/',
  '/free-website-audit-services/',
  '/aeo-services/',
  '/content-marketing-services/',
  '/social-media-services/',
  '/ecommerce-marketing-services/',
  '/b2b-marketing-services/',
  '/performance-marketing-services/',
  '/services/ai-search/',
  '/services/ppc-advertising/',
  '/services/ppc/google-ads/',
  '/services/ppc/meta-ads/',
  '/services/ppc/linkedin-ads/',
  '/services/seo/local-seo/',
  '/services/seo/enterprise-seo/',
  '/services/seo/on-page-seo/',
  '/services/seo/technical-seo/',
  '/services/seo-consulting/'
];

const results = [];

for (const p of core) {
  const filePath = p === '/' ? 'out/index.html' : 'out' + p.replace(/\/$/, '') + '/index.html';
  if (!fs.existsSync(filePath)) {
    results.push({ p, can: 'MISSING', og: 'MISSING', schemaUrl: 'MISSING', mismatch: true });
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  const canMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  const ogMatch = html.match(/<meta[^>]*property=["']og:url["'][^>]*content=["']([^"']*)["']/i);
  const schemaMatches = [...html.matchAll(/"url"\s*:\s*"([^"]*)"/gi)].map(m => m[1]);
  
  const can = canMatch ? canMatch[1] : 'NONE';
  const og = ogMatch ? ogMatch[1] : 'NONE';
  const schemaUrl = schemaMatches.find(u => u.startsWith('https://igrdigital.com') && !u.includes('#') && !u.includes('/logo') && !u.includes('/Brand')) || 'NONE';
  
  const expectedCan = 'https://igrdigital.com' + p;
  const mismatch = (can !== expectedCan) || (og !== expectedCan) || (schemaUrl !== 'NONE' && schemaUrl !== expectedCan);
  
  results.push({ p, can, og, schemaUrl, mismatch });
}

console.log('| Page Route | Canonical URL | OG URL | Schema URL | Status |');
console.log('| :--- | :--- | :--- | :--- | :--- |');
for (const r of results) {
  console.log(`| ${r.p} | ${r.can} | ${r.og} | ${r.schemaUrl} | ${r.mismatch ? '**MISMATCH**' : 'OK'} |`);
}

