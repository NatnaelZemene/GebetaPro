const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '../backend/database/data/gondar');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'helpers.js');

for (const file of files) {
  const content = fs.readFileSync(path.join(dir, file), 'utf8');
  const urls = content.match(/https?:\/\/[^\s"'`,]+/g) || [];
  const imgUrls = urls.filter(u => u.includes('wikimedia') || u.includes('unsplash') || u.includes('.jpg') || u.includes('.png'));
  console.log(`${file.padEnd(25)}: Total img URLs = ${imgUrls.length}`);
  if (imgUrls.length > 0) {
    console.log('   Sample 1:', imgUrls[0]);
    console.log('   Sample 2:', imgUrls[1] || 'none');
  }
}
