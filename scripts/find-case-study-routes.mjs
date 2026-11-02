import fs from 'fs';
import path from 'path';

function walk(dir) {
  let res = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      res = res.concat(walk(full));
    } else {
      res.push(full);
    }
  });
  return res;
}

const outFiles = walk('./out');
const csPages = outFiles.filter(f => f.includes('case-stud'));
console.log('Case studies pages in out/:');
console.log(csPages);

