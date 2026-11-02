import fs from 'fs';

const c = fs.readFileSync('components/about/WhoWeAreCustomView.tsx', 'utf8');
const lines = c.split('\n');

console.log('Numbers / Credibility in WhoWeAreCustomView.tsx:');
lines.forEach((l, idx) => {
  if (/\b\d+[\+\%]?\b|award|council|partner|clutch|forbes/i.test(l)) {
    if (!l.includes('className') || l.includes('Awards') || l.includes('Forbes') || l.includes('Years') || l.includes('reviews')) {
      console.log(`L${idx+1}: ${l.trim()}`);
    }
  }
});

