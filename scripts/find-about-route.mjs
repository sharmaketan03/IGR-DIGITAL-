import fs from 'fs';
import path from 'path';

function walk(dir) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (!full.includes('node_modules') && !full.includes('.next') && !full.includes('out') && !full.includes('.git')) {
        res = res.concat(walk(full));
      }
    } else {
      res.push(full);
    }
  });
  return res;
}

const files = walk('./app');
console.log('App files:');
console.log(files);

