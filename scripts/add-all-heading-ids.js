const fs = require('fs');
const path = require('path');

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

// 1. components/pages/trustedBrand.tsx
let tb = fs.readFileSync('components/pages/trustedBrand.tsx', 'utf8');
tb = tb.replace(
  '<h2 className="text-center text-xs font-bold uppercase tracking-widest text-slate-700">',
  '<h2 id="trusted-by-brands" className="text-center text-xs font-bold uppercase tracking-widest text-slate-700">'
);
fs.writeFileSync('components/pages/trustedBrand.tsx', tb, 'utf8');
console.log('1. Added id to trustedBrand.tsx');

// 2. components/services/StruggleVsSolutionSection.tsx
let sv = fs.readFileSync('components/services/StruggleVsSolutionSection.tsx', 'utf8');
sv = sv.replace(
  '<h2 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[44px] lg:leading-[1.2]">',
  '<h2 id="ecommerce-seo-tuned-for-checkout-conversion" className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[44px] lg:leading-[1.2]">'
);
sv = sv.replace(
  '{struggleHeaderTitle}\n            </h3>',
  '{struggleHeaderTitle}\n            </h3>'
);
// Let's add IDs to struggleHeaderTitle and solutionHeaderTitle
sv = sv.replace(
  '<h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\n              {struggleHeaderTitle}',
  '<h3 id="your-daily-struggles" className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\n              {struggleHeaderTitle}'
);
sv = sv.replace(
  '<h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\r\n              {struggleHeaderTitle}',
  '<h3 id="your-daily-struggles" className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\r\n              {struggleHeaderTitle}'
);
sv = sv.replace(
  '<h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\n              {solutionHeaderTitle}',
  '<h3 id="our-proven-solution" className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\n              {solutionHeaderTitle}'
);
sv = sv.replace(
  '<h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\r\n              {solutionHeaderTitle}',
  '<h3 id="our-proven-solution" className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-6">\r\n              {solutionHeaderTitle}'
);
fs.writeFileSync('components/services/StruggleVsSolutionSection.tsx', sv, 'utf8');
console.log('2. Added ids to StruggleVsSolutionSection.tsx');

// 3. components/services/DeliverablesMatrix.tsx
let dm = fs.readFileSync('components/services/DeliverablesMatrix.tsx', 'utf8');
dm = dm.replace(
  '<h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0B1222] tracking-tight leading-snug">',
  '<h2 id="the-e-commerce-seo-agency-that-blends-architecture-technology-and-conversion" className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0B1222] tracking-tight leading-snug">'
);
dm = dm.replace(
  '<h3 className="text-xl sm:text-2xl lg:text-[24px] font-extrabold text-[#0F172A] leading-snug">',
  '<h3 id="dedicated-ecommerce-squad" className="text-xl sm:text-2xl lg:text-[24px] font-extrabold text-[#0F172A] leading-snug">'
);
dm = dm.replace(
  '<h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0F172A] leading-snug">',
  '<h2 id="retail-architecture-conversion-optimization" className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0F172A] leading-snug">'
);
dm = dm.replace(
  '<h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0066CC] leading-snug">',
  '<h3 id="ecommerce-seo-experts-approach" className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#0066CC] leading-snug">'
);
fs.writeFileSync('components/services/DeliverablesMatrix.tsx', dm, 'utf8');
console.log('3. Added ids to DeliverablesMatrix.tsx');

// 4. components/services/SprintRoadmap.tsx
let sr = fs.readFileSync('components/services/SprintRoadmap.tsx', 'utf8');
sr = sr.replace(
  '<h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B132B]">',
  '<h2 id="predictable-growth-in-90-days" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B132B]">'
);
sr = sr.replace(
  '<h3 className="text-base sm:text-lg font-bold text-[#0B132B]">',
  '<h3 id={`step-${s.timeframe.toLowerCase().replace(/[^a-z0-9]/g, "-")}`} className="text-base sm:text-lg font-bold text-[#0B132B]">'
);
fs.writeFileSync('components/services/SprintRoadmap.tsx', sr, 'utf8');
console.log('4. Added ids to SprintRoadmap.tsx');

// 5. components/services/TechStackGrid.tsx
let ts = fs.readFileSync('components/services/TechStackGrid.tsx', 'utf8');
ts = ts.replace(
  '<h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B1120]">',
  '<h2 id="sophisticated-tech-stack" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B1120]">'
);
ts = ts.replace(
  '<h3 className="text-base sm:text-[17px] font-bold text-[#0B1120] leading-snug">',
  '<h3 id={`tool-${slugify(col.category)}`} className="text-base sm:text-[17px] font-bold text-[#0B1120] leading-snug">'
);
if (!ts.includes('function slugify(')) {
  ts = 'import { slugifyHeading as slugify } from "@/lib/slugify";\n' + ts;
}
fs.writeFileSync('components/services/TechStackGrid.tsx', ts, 'utf8');
console.log('5. Added ids to TechStackGrid.tsx');

// 6. components/services/AuditQuoteWidget.tsx
let aq = fs.readFileSync('components/services/AuditQuoteWidget.tsx', 'utf8');
aq = aq.replace(
  '<h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[44px]">',
  '<h2 id="discover-whats-holding-your-website-back" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[44px]">'
);
fs.writeFileSync('components/services/AuditQuoteWidget.tsx', aq, 'utf8');
console.log('6. Added ids to AuditQuoteWidget.tsx');

// 7. components/pages/pricesection.tsx
if (fs.existsSync('components/pages/pricesection.tsx')) {
  let pr = fs.readFileSync('components/pages/pricesection.tsx', 'utf8');
  pr = pr.replace(
    '<h2 id="pricing" className="text-3xl font-extrabold',
    '<h2 id="ecommerce-seo-pricing-plans" className="text-3xl font-extrabold'
  );
  if (!pr.includes('id="starter-plan"')) {
    pr = pr.replace(/<h3 className="text-lg font-bold text-slate-900">/g, (m, offset) => {
      return `<h3 id="plan-tier" className="text-lg font-bold text-slate-900">`;
    });
  }
  fs.writeFileSync('components/pages/pricesection.tsx', pr, 'utf8');
  console.log('7. Updated pricesection.tsx');
}

// 8. components/pages/serviceContent.tsx
if (fs.existsSync('components/pages/serviceContent.tsx')) {
  let sc = fs.readFileSync('components/pages/serviceContent.tsx', 'utf8');
  sc = sc.replace(
    '<h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1120] tracking-tight">',
    '<h2 id="ecommerce-seo-in-depth-guide" className="text-2xl sm:text-3xl font-extrabold text-[#0B1120] tracking-tight">'
  );
  fs.writeFileSync('components/pages/serviceContent.tsx', sc, 'utf8');
  console.log('8. Updated serviceContent.tsx');
}

// 9. components/pages/caseStudy.tsx
if (fs.existsSync('components/pages/caseStudy.tsx')) {
  let cs = fs.readFileSync('components/pages/caseStudy.tsx', 'utf8');
  cs = cs.replace(
    '<h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">',
    '<h2 id="turn-organic-search-traffic-into-store-sales" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">'
  );
  fs.writeFileSync('components/pages/caseStudy.tsx', cs, 'utf8');
  console.log('9. Updated caseStudy.tsx');
}

// 10. components/pages/teamProcess.tsx
if (fs.existsSync('components/pages/teamProcess.tsx')) {
  let tp = fs.readFileSync('components/pages/teamProcess.tsx', 'utf8');
  tp = tp.replace(
    '<h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-[#0B1120] sm:text-5xl lg:text-6xl text-center">',
    '<h2 id="ecommerce-growth-retail-seo-experts" className="text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-[#0B1120] sm:text-5xl lg:text-6xl text-center">'
  );
  fs.writeFileSync('components/pages/teamProcess.tsx', tp, 'utf8');
  console.log('10. Updated teamProcess.tsx');
}

// 11. components/pages/blogResourcesPreview.tsx
if (fs.existsSync('components/pages/blogResourcesPreview.tsx')) {
  let br = fs.readFileSync('components/pages/blogResourcesPreview.tsx', 'utf8');
  br = br.replace(
    '<h2 className="text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl lg:text-5xl">',
    '<h2 id="proven-frameworks-and-industry-insights" className="text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl lg:text-5xl">'
  );
  fs.writeFileSync('components/pages/blogResourcesPreview.tsx', br, 'utf8');
  console.log('11. Updated blogResourcesPreview.tsx');
}

// 12. components/pages/finalCtaStats.tsx
if (fs.existsSync('components/pages/finalCtaStats.tsx')) {
  let fc = fs.readFileSync('components/pages/finalCtaStats.tsx', 'utf8');
  fc = fc.replace(
    '<h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0B1120] sm:text-5xl md:text-6xl">',
    '<h2 id="start-scaling-predictable-revenue" className="text-3xl font-extrabold leading-tight tracking-tight text-[#0B1120] sm:text-5xl md:text-6xl">'
  );
  fs.writeFileSync('components/pages/finalCtaStats.tsx', fc, 'utf8');
  console.log('12. Updated finalCtaStats.tsx');
}

