const fs = require('fs');

console.log('=== TASK 1: CANONICAL & TRAILING SLASH DIAGNOSTICS ===');

// 1. Next.config
const nextConfig = fs.readFileSync('next.config.ts', 'utf8');
const tsMatch = nextConfig.match(/trailingSlash:\s*([a-zA-Z]+)/);
console.log('1. next.config.ts trailingSlash:', tsMatch ? tsMatch[1] : 'not found');

// 2. Canonical in app/services/[slug]/page.tsx
const servicePage = fs.readFileSync('app/services/[slug]/page.tsx', 'utf8');
const ecomCanonicalMatch = servicePage.match(/if\s*\(slug\s*===\s*"ecommerce-seo"\)[\s\S]*?canonicalUrl\s*=\s*"([^"]+)"/);
console.log('2. app/services/[slug]/page.tsx ecommerce canonicalUrl:', ecomCanonicalMatch ? ecomCanonicalMatch[1] : 'not found');

// 3. app/(site)/ecommerce-seo-services/page.tsx
if (fs.existsSync('app/(site)/ecommerce-seo-services/page.tsx')) {
  console.log('3. app/(site)/ecommerce-seo-services/page.tsx exists');
  console.log(fs.readFileSync('app/(site)/ecommerce-seo-services/page.tsx', 'utf8').trim());
}

// 4. out/ecommerce-seo-services/index.html
if (fs.existsSync('out/ecommerce-seo-services/index.html')) {
  const html = fs.readFileSync('out/ecommerce-seo-services/index.html', 'utf8');
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  const ogUrl = (html.match(/<meta property="og:url" content="([^"]*)"/) || [])[1];
  console.log('4. out/ HTML canonical:', canonical);
  console.log('   out/ HTML og:url:', ogUrl);
  
  // JSON-LD urls
  const ldJsonMatch = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  if (ldJsonMatch) {
    const json = JSON.parse(ldJsonMatch[1]);
    console.log('   JSON-LD @graph node @ids:');
    json['@graph'].forEach(n => {
      console.log(`     - [${n['@type']}] @id: ${n['@id']} | url: ${n.url || 'none'}`);
    });
  }
}

// 5. Sitemap
if (fs.existsSync('app/sitemap.ts')) {
  const sitemap = fs.readFileSync('app/sitemap.ts', 'utf8');
  const match = sitemap.match(/\/ecommerce-seo[^\n"']*/);
  console.log('5. app/sitemap.ts ecommerce match:', match ? match[0] : 'dynamic / registry');
}

