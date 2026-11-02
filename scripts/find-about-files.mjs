import fs from 'fs';
import path from 'path';

function findFiles(dir, match) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (!full.includes('node_modules') && !full.includes('.next') && !full.includes('out')) {
        res = res.concat(findFiles(full, match));
      }
    } else if (f.toLowerCase().includes(match)) {
      res.push(full);
    }
  });
  return res;
}

console.log('Files matching about:');
console.log(findFiles('.', 'about'));

