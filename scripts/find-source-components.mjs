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
  if (c.includes('text-[#161c2d] leading-snug')) {
    console.log('Heading 2 found in:', f);
  }
  if (c.includes('tracking-tight text-slate-950 sm:text-4xl')) {
    console.log('Heading 1 found in:', f);
  }
  if (c.includes('text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[40px]')) {
    console.log('Heading 3 found in:', f);
  }
});

