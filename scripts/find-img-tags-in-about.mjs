import fs from 'fs';

const c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');
const lines = c.split('\n');

lines.forEach((l, idx) => {
  if (l.includes('<img') || l.includes('<Image')) {
    console.log(`Line ${idx + 1}: ${l.trim()}`);
    // Print next 6 lines
    for (let k = 1; k <= 6; k++) {
      if (lines[idx + k]) console.log(`   ${lines[idx + k].trim()}`);
    }
  }
});

