import fs from 'fs';

// 1. CaseStudiesHero.tsx
let hero = fs.readFileSync('components/pages/CaseStudiesHero.tsx', 'utf8');
if (!hero.includes('id=')) {
  hero = hero.replace(
    '<h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]">',
    '<h1 id="case-studies-hero" className="text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]">'
  );
  fs.writeFileSync('components/pages/CaseStudiesHero.tsx', hero, 'utf8');
  console.log('Added id="case-studies-hero" to CaseStudiesHero.tsx');
}

// 2. CaseStudiesGrid.tsx
let grid = fs.readFileSync('components/pages/CaseStudiesGrid.tsx', 'utf8');
if (!grid.includes('slugifyHeading')) {
  grid = grid.replace(
    'import React, { useState } from "react";',
    'import React, { useState } from "react";\nimport { slugifyHeading as slugify } from "@/lib/slugify";'
  );
}

grid = grid.replace(
  '<h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl lg:text-5xl">',
  '<h2 id="ranking-proof-and-breakdowns" className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl lg:text-5xl">'
);

grid = grid.replace(
  '<h3 className="text-lg sm:text-xl font-black tracking-wider uppercase text-white font-sans">\n                    {study.client}\n                  </h3>',
  '<h3 id={slugify(study.client)} className="text-lg sm:text-xl font-black tracking-wider uppercase text-white font-sans">\n                    {study.client}\n                  </h3>'
);

fs.writeFileSync('components/pages/CaseStudiesGrid.tsx', grid, 'utf8');
console.log('Added slugify heading IDs to CaseStudiesGrid.tsx');

