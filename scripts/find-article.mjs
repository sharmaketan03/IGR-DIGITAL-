import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      if (!full.includes('node_modules') && !full.includes('.next') && !full.includes('out') && !full.includes('.git') && !full.includes('scripts')) {
        results = results.concat(walk(full));
      }
    } else {
      if (file.endsWith('.ts') || file.endsWith('.tsx')) {
        results.push(full);
      }
    }
  });
  return results;
}

const files = walk('./components');
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  if (c.includes('loading="eager"') || c.includes("loading='eager'")) {
    console.log('loading="eager" in:', f);
  }
});

