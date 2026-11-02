import fs from 'fs';

const c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');
const lines = c.split('\n');

lines.forEach((l, idx) => {
  if (/<h[1-6]/i.test(l)) {
    console.log(`Line ${idx + 1}: ${l.trim()}`);
  }
});

