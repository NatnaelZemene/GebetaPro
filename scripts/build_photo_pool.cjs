// scripts/build_photo_pool.cjs
const fs = require('fs');
const path = require('path');

// Domain search terms / seed photo IDs from Unsplash and Wikimedia
// We include extensive verified IDs and category mappings
const domainSeeds = {
  dental: [
    'photo-1588776814546-1ffcf47267a5',
    'photo-1629909613654-28e377c37b09',
    'photo-1606811841689-23dfddce3e95',
    'photo-1663755489920-5e09f66d011a',
    'photo-1662837625421-5fd8ed6131a0',
    'photo-1598256989800-fe5f95da9787',
    'photo-1579684385127-1ef15d508118',
    'photo-1588776814546-1ffcf47267a5',
    'photo-1598256989800-fe5f95da9787'
  ]
};
