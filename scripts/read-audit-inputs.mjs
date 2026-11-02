import fs from 'fs';

const c = fs.readFileSync('components/pages/FreeAuditLandingClient.tsx', 'utf8');
const lines = c.split('\n');

for (let i = 150; i < 360; i++) {
  console.log(lines[i]);
}

