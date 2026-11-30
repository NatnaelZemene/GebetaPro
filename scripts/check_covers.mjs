import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = './backend/database/data/gondar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'helpers.js');

for (const file of files) {
  const fullPath = path.resolve(dir, file);
  const mod = await import(pathToFileURL(fullPath).href);
  const exportKey = Object.keys(mod)[0];
  const list = mod[exportKey];
  console.log(`\n=================== ${file} ===================`);
  list.slice(0, 5).forEach(p => {
    const coverName = p.cover ? decodeURIComponent(p.cover.split('/').pop().split('?')[0]) : 'NONE';
    console.log(`[${p.name}]`);
    console.log(`   Cover: ${coverName}`);
  });
}
