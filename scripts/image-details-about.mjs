import fs from 'fs';
import path from 'path';

const teamDir = './public/team';
console.log('Files in public/team:');
if (fs.existsSync(teamDir)) {
  fs.readdirSync(teamDir).forEach(f => {
    const stat = fs.statSync(path.join(teamDir, f));
    console.log(`- ${f}: ${(stat.size / 1024).toFixed(1)} KB`);
  });
}

