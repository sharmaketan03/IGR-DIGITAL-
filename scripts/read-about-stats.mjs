import fs from 'fs';

const c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');
const lines = c.split('\n');

for (let i = 145; i < 265; i++) {
  console.log(lines[i]);
}

