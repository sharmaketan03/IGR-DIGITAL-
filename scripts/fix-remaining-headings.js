const fs = require('fs');

// 1. TabbedFeatureShowcase.tsx
let tf = fs.readFileSync('components/services/TabbedFeatureShowcase.tsx', 'utf8');
tf = tf.replace(
  '<h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] leading-tight">',
  '<h2 id="revenue-blueprint" className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[42px] leading-tight">'
);
tf = tf.replace(
  '<h3 className="mt-3.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl leading-snug">',
  '<h3 id="tailored-growth-blueprints" className="mt-3.5 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl leading-snug">'
);
fs.writeFileSync('components/services/TabbedFeatureShowcase.tsx', tf, 'utf8');
console.log('Updated TabbedFeatureShowcase.tsx');

// 2. BannerHeaderPricing.tsx (in case pricesection uses BannerHeaderPricing)
if (fs.existsSync('components/services/BannerHeaderPricing.tsx')) {
  let bhp = fs.readFileSync('components/services/BannerHeaderPricing.tsx', 'utf8');
  bhp = bhp.replace(/<h2/g, '<h2 id="ecommerce-pricing-packages"');
  fs.writeFileSync('components/services/BannerHeaderPricing.tsx', bhp, 'utf8');
}

// 3. ServiceContent / Content headings
// Let's inspect components/pages/serviceContent.tsx to see what headings it renders
if (fs.existsSync('components/pages/serviceContent.tsx')) {
  let sc = fs.readFileSync('components/pages/serviceContent.tsx', 'utf8');
  // Check headings in sc
  console.log('serviceContent headings snippet:');
  const matches = sc.match(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/g) || [];
  matches.forEach(m => console.log('  sc heading:', m.substring(0, 60)));
}

