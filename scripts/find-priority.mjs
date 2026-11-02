import fs from 'fs';

const c = fs.readFileSync('components/services/CaseStudiesInteractiveTabsVariant.tsx', 'utf8');
const lines = c.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('loading=') || l.includes('priority')) {
    console.log(idx + 1, l.trim());
  }
});

