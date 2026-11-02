import fs from 'fs';

console.log('--- app/(site)/contact/page.tsx ---');
console.log(fs.readFileSync('app/(site)/contact/page.tsx', 'utf8'));

console.log('--- app/(site)/case-studies/page.tsx ---');
console.log(fs.readFileSync('app/(site)/case-studies/page.tsx', 'utf8'));

