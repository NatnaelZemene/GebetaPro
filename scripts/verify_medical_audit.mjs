import { HEALTHCARE_PROFILES } from '../backend/database/data/gondar/healthcare.js';

const inspectSlugs = [
  'stadium-medium-clinic-gondar',
  'jan-tekel-specialty-dental-clinic',
  'gondar-eye-hospital-and-clinic',
  'ayira-general-hospital',
  'heal-mch-surgery-specialty-center',
  'mulu-gondar-specialized-hospital',
  'walia-community-pharmacy',
  'fasiledes-advanced-diagnostic-lab'
];

for (const slug of inspectSlugs) {
  const p = HEALTHCARE_PROFILES.find(x => x.slug === slug);
  console.log(`\n=== [${p.name}] (${slug}) ===`);
  console.log('   Avatar :', p.avatar);
  console.log('   Cover  :', p.cover);
  console.log('   Gallery:', p.gallery);
}
