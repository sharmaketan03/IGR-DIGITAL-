import fs from 'fs';

let c = fs.readFileSync('components/pages/teamProcess.tsx', 'utf8');
if (c.includes('loading={index === 0 ? "eager" : "lazy"}')) {
  c = c.replace('loading={index === 0 ? "eager" : "lazy"}', 'loading="lazy" decoding="async"');
  fs.writeFileSync('components/pages/teamProcess.tsx', c, 'utf8');
  console.log('Successfully replaced eager with lazy in teamProcess.tsx');
} else {
  console.log('Could not find eager string in teamProcess.tsx');
}

