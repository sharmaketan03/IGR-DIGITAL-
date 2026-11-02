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
const auditLinks = [];

files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  const matches = [...c.matchAll(/href=["']([^"']*audit[^"']*)["']/gi)];
  matches.forEach(m => {
    auditLinks.push({ file: f, href: m[1] });
  });
});

console.log('Total audit links found in code:', auditLinks.length);
const uniqueHrefs = [...new Set(auditLinks.map(l => l.href))];
console.log('Unique audit hrefs:');
console.log(uniqueHrefs);

