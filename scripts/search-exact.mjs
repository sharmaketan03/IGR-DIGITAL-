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
  if (c.includes('mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl')) {
    console.log('Component 1 found in:', f);
  }
  if (c.includes('text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#161c2d] leading-snug')) {
    console.log('Component 2 found in:', f);
  }
  if (c.includes('text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[40px] leading-tight')) {
    console.log('Component 3 found in:', f);
  }
});

