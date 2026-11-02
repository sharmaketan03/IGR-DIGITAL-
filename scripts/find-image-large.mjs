import fs from 'fs';

const c = fs.readFileSync('components/pages/OverlappingSupportCard.tsx', 'utf8');
const lines = c.split('\n');

lines.forEach((l, idx) => {
  if (l.includes('<img') || l.includes('<Image')) {
    console.log(`L${idx+1}: ${l.trim()}`);
    for (let k = 1; k <= 4; k++) {
      if (lines[idx+k]) console.log(`   ${lines[idx+k].trim()}`);
    }
  }
});

