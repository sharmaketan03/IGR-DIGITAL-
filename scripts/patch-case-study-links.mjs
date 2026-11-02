import fs from 'fs';

let content = fs.readFileSync('components/Data/homeData.tsx', 'utf8');

const targets = [
  'href: "/case-studies/dream-house-group"',
  'href: "/case-studies/education-system"',
  'href: "/case-studies/chatto"',
  'href: "/case-studies/rajasthan-car-world"',
  'href: "/case-studies/regain-roots"',
  'href: "/case-studies/jawaharat"'
];

for (const target of targets) {
  content = content.replaceAll(target, 'href: "/case-studies/"');
}

fs.writeFileSync('components/Data/homeData.tsx', content, 'utf8');
console.log('Successfully replaced 6 case study links in homeData.tsx with /case-studies/');

