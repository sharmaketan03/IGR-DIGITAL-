import fs from 'fs';

// 1. HowWeDeliverResults.tsx
let f1 = fs.readFileSync('components/pages/HowWeDeliverResults.tsx', 'utf8');
if (!f1.includes('slugifyHeading')) {
  f1 = 'import { slugifyHeading as slugify } from "@/lib/slugify";\n' + f1;
}
f1 = f1.replace(
  '<h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#161c2d] leading-snug">',
  '<h2 id={slugify(title)} className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#161c2d] leading-snug">'
);
f1 = f1.replace(
  '<h3 className="text-base sm:text-[17px] font-bold text-[#161c2d] leading-snug">',
  '<h3 id={slugify(card.title)} className="text-base sm:text-[17px] font-bold text-[#161c2d] leading-snug">'
);
fs.writeFileSync('components/pages/HowWeDeliverResults.tsx', f1, 'utf8');
console.log('Updated HowWeDeliverResults.tsx with slugify ids');

// 2. CustomServiceLayouts.tsx
let f2 = fs.readFileSync('components/services/CustomServiceLayouts.tsx', 'utf8');
if (!f2.includes('slugifyHeading')) {
  f2 = f2.replace(
    'import React from "react";',
    'import React from "react";\nimport { slugifyHeading as slugify } from "@/lib/slugify";'
  );
}
f2 = f2.replace(
  '<h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">',
  '<h2 id={slugify(data.whyChooseUs.title)} className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">'
);
f2 = f2.replace(
  '<h3 className="mt-5 text-lg font-bold text-slate-900">{b.title}</h3>',
  '<h3 id={slugify(b.title)} className="mt-5 text-lg font-bold text-slate-900">{b.title}</h3>'
);
fs.writeFileSync('components/services/CustomServiceLayouts.tsx', f2, 'utf8');
console.log('Updated CustomServiceLayouts.tsx with slugify ids');

// 3. UniversalCtaBanner.tsx
let f3 = fs.readFileSync('components/services/UniversalCtaBanner.tsx', 'utf8');
if (!f3.includes('slugifyHeading')) {
  f3 = f3.replace(
    'import React from "react";',
    'import React from "react";\nimport { slugifyHeading as slugify } from "@/lib/slugify";'
  );
}
f3 = f3.replace(
  '<h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[40px] leading-tight">',
  '<h2 id={slugify(title)} className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[40px] leading-tight">'
);
f3 = f3.replace(
  '<h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-[42px] leading-tight">',
  '<h2 id={slugify(title)} className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-[42px] leading-tight">'
);
f3 = f3.replace(
  '<h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl leading-tight">',
  '<h2 id={slugify(title)} className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl leading-tight">'
);
f3 = f3.replace(
  '<h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl text-white">',
  '<h2 id={slugify(title)} className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl text-white">'
);
fs.writeFileSync('components/services/UniversalCtaBanner.tsx', f3, 'utf8');
console.log('Updated UniversalCtaBanner.tsx with slugify ids');

