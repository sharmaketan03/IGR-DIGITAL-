import fs from 'fs';

const c = fs.readFileSync('components/Data/caseStudiesPageData.ts', 'utf8');
const clients = [...c.matchAll(/client:\s*"([^"]+)"/g)].map(m => m[1]);
console.log('Case studies clients:');
console.log(clients);

const results = [...c.matchAll(/resultStatement:\s*"([^"]+)"/g)].map(m => m[1]);
console.log('\nResult statements:');
results.forEach((r, idx) => console.log(`${idx+1}. [${clients[idx]}] ${r}`));

