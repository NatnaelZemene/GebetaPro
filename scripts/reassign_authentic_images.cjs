// scripts/reassign_authentic_images.cjs
const fs = require('fs');
const path = require('path');

// Read verified palette from task 714
const verifiedPalette = JSON.parse(fs.readFileSync('scripts/verified_palette.json', 'utf8'));

// Format helpers
const unsplash = (id, w = 1200, h = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

const unsplashCover = (id) => unsplash(id, 1400, 600);
const unsplashAvatar = (id) => unsplash(id, 400, 400);

console.log('Verified domains:', Object.keys(verifiedPalette));
for (const [k, v] of Object.entries(verifiedPalette)) {
  console.log(`  ${k.padEnd(16)}: ${v.length} verified IDs`);
}
