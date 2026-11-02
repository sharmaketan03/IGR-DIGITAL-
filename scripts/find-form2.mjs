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
    } else if (f.endsWith('.tsx')) {
      res.push(full);
    }
  });
  return res;
}

const files = walk('./components');
files.forEach(f => {
  const c = fs.readFileSync(f, 'utf8');
  if (c.includes("John's Coffee Shop")) {
    console.log("Form #2 found in:", f);
  }
});

