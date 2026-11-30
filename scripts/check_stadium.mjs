import { HEALTHCARE_PROFILES } from '../backend/database/data/gondar/healthcare.js';
const s = HEALTHCARE_PROFILES.find(x => x.slug.includes('stadium'));
console.log('Stadium clinic:', s.name);
console.log('avatar:', s.avatar);
console.log('cover:', s.cover);
console.log('gallery:', s.gallery);
