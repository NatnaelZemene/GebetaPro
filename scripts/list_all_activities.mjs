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
  console.log(`\n=== ${file} (${list.length}) ===`);
  list.forEach(p => {
    console.log(`- [${p.slug}] "${p.name}" | Headline: "${p.headline?.slice(0, 60)}..."`);
  });
}
