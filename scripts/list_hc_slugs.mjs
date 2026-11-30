import { HEALTHCARE_PROFILES } from '../backend/database/data/gondar/healthcare.js';
HEALTHCARE_PROFILES.forEach(p => console.log(p.slug, ':', p.name));
