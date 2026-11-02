const fs = require('fs');

// 1. components/services/UniversalCtaBanner.tsx
if (fs.existsSync('components/services/UniversalCtaBanner.tsx')) {
  let ucb = fs.readFileSync('components/services/UniversalCtaBanner.tsx', 'utf8');
  ucb = ucb.replace(
    '<h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">',
    '<h2 id="turn-high-intent-searches-into-confirmed-customers" className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">'
  );
  fs.writeFileSync('components/services/UniversalCtaBanner.tsx', ucb, 'utf8');
  console.log('Updated UniversalCtaBanner.tsx');
}

// 2. components/pages/comparison.tsx
if (fs.existsSync('components/pages/comparison.tsx')) {
  let cmp = fs.readFileSync('components/pages/comparison.tsx', 'utf8');
  cmp = cmp.replace(
    '<h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">',
    '<h2 id="how-our-ecommerce-seo-delivers-more-sales" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">'
  );
  fs.writeFileSync('components/pages/comparison.tsx', cmp, 'utf8');
  console.log('Updated comparison.tsx');
}

// 3. components/pages/pricesection.tsx plans (Starter, Growth, Custom)
if (fs.existsSync('components/pages/pricesection.tsx')) {
  let ps = fs.readFileSync('components/pages/pricesection.tsx', 'utf8');
  ps = ps.replace(
    '<h3 className="text-lg font-bold text-slate-900">{tier.name}</h3>',
    '<h3 id={`plan-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`} className="text-lg font-bold text-slate-900">{tier.name}</h3>'
  );
  ps = ps.replace(
    '<h3 id="plan-tier" className="text-lg font-bold text-slate-900">{tier.name}</h3>',
    '<h3 id={`plan-${tier.name.toLowerCase().replace(/[^a-z0-9]/g, "-")}`} className="text-lg font-bold text-slate-900">{tier.name}</h3>'
  );
  fs.writeFileSync('components/pages/pricesection.tsx', ps, 'utf8');
  console.log('Updated pricesection.tsx tiers');
}

// 4. components/pages/caseStudy.tsx client cards (Aura, Synthetix)
if (fs.existsSync('components/pages/caseStudy.tsx')) {
  let cs = fs.readFileSync('components/pages/caseStudy.tsx', 'utf8');
  cs = cs.replace(
    '<h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">',
    '<h3 id={`case-study-${(item.title || item.client || "client").toLowerCase().replace(/[^a-z0-9]/g, "-")}`} className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">'
  );
  // Also check if caseItem is used
  cs = cs.replace(
    '<h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">\n                      {caseItem.client || caseItem.title}',
    '<h3 id={`case-${(caseItem.client || caseItem.title || "study").toLowerCase().replace(/[^a-z0-9]/g, "-")}`} className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">\n                      {caseItem.client || caseItem.title}'
  );
  cs = cs.replace(
    '<h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">\r\n                      {caseItem.client || caseItem.title}',
    '<h3 id={`case-${(caseItem.client || caseItem.title || "study").toLowerCase().replace(/[^a-z0-9]/g, "-")}`} className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">\r\n                      {caseItem.client || caseItem.title}'
  );
  fs.writeFileSync('components/pages/caseStudy.tsx', cs, 'utf8');
  console.log('Updated caseStudy.tsx cards');
}

// 5. components/pages/teamProcess.tsx card headings
if (fs.existsSync('components/pages/teamProcess.tsx')) {
  let tp = fs.readFileSync('components/pages/teamProcess.tsx', 'utf8');
  tp = tp.replace(
    '<h3 className="text-lg sm:text-xl font-bold leading-snug tracking-tight text-white">',
    '<h3 id={`outcome-${card.title.toLowerCase().replace(/[^a-z0-9]/g, "-").substring(0, 30)}`} className="text-lg sm:text-xl font-bold leading-snug tracking-tight text-white">'
  );
  fs.writeFileSync('components/pages/teamProcess.tsx', tp, 'utf8');
  console.log('Updated teamProcess.tsx cards');
}

// 6. components/pages/blogResourcesPreview.tsx
if (fs.existsSync('components/pages/blogResourcesPreview.tsx')) {
  let br = fs.readFileSync('components/pages/blogResourcesPreview.tsx', 'utf8');
  br = br.replace(
    '<h3 className="text-[16px] sm:text-[17px] font-bold leading-snug text-[#0B1120] transition-colors group-hover:text-[#033B6C] line-clamp-2">',
    '<h3 id={`article-${item.title.toLowerCase().replace(/[^a-z0-9]/g, "-").substring(0, 30)}`} className="text-[16px] sm:text-[17px] font-bold leading-snug text-[#0B1120] transition-colors group-hover:text-[#033B6C] line-clamp-2">'
  );
  fs.writeFileSync('components/pages/blogResourcesPreview.tsx', br, 'utf8');
  console.log('Updated blogResourcesPreview.tsx articles');
}

