import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = './backend/database/data/gondar';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'helpers.js');

let total = 0;
for (const file of files) {
  const fullPath = path.resolve(dir, file);
  const mod = await import(pathToFileURL(fullPath).href);
  const exportKey = Object.keys(mod)[0];
  const list = mod[exportKey];
  console.log(`${file.padEnd(25)}: ${list.length} profiles (Export: ${exportKey})`);
  total += list.length;
}
console.log('Total profiles:', total);
