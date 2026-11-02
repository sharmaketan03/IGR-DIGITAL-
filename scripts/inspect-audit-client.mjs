import fs from 'fs';

const c = fs.readFileSync('components/pages/FreeAuditLandingClient.tsx', 'utf8');
const lines = c.split('\n');

console.log('=== INPUTS & HEADINGS in FreeAuditLandingClient ===');
lines.forEach((l, idx) => {
  if (/<(input|textarea|select|h[1-6]|button)/i.test(l)) {
    console.log(`L${idx+1}: ${l.trim()}`);
  }
});

