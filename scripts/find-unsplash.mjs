import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const full = path.join(dir, file);
    const stat = fs.statSync(full);
    if (stat && stat.isDirectory()) {
      if (!full.includes('node_modules') && !full.includes('.next') && !full.includes('out') && !full.includes('.git')) {
        results = results.concat(walk(full));
      }
    } else {
      if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.jsx')) {
        results.push(full);
      }
    }
  });
  return results;
}

const files = walk('.');
const matches = [];
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  if (c.includes('images.unsplash.com') && !c.includes('fm=webp')) {
    matches.push(f);
  }
});

console.log('Files with Unsplash images missing fm=webp:');
console.log(matches);

