import fs from 'fs';
import path from 'path';

function walk(dir) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (!full.includes('node_modules') && !full.includes('.next') && !full.includes('out') && !full.includes('.git') && !full.includes('scripts')) {
        res = res.concat(walk(full));
      }
    } else if (f.endsWith('.tsx') || f.endsWith('.ts')) {
      res.push(full);
    }
  });
  return res;
}

const files = walk('.');
const claimsPatterns = [
  /22\+?\s*years/i,
  /1\.5M\+?\s*keywords/i,
  /18,?500\+?\s*projects/i,
  /6K\+?\s*happy clients/i,
  /4\.[89]\s*\/\s*5/i,
  /20\+?\s*countries/i,
  /Forbes Agency Council/i,
  /Google Partner/i,
  /Meta Business Partner/i,
  /Clutch/i,
  /Global Search Excellence/i,
  /Vogue Awards/i
];

const found = [];
files.forEach(f => {
  const text = fs.readFileSync(f, 'utf8');
  claimsPatterns.forEach(pat => {
    const match = text.match(pat);
    if (match) {
      found.push({ file: f, claim: match[0] });
    }
  });
});

console.log('Found claims across codebase:', found.length);
console.table(found);

