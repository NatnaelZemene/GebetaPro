// Curated list of photo IDs for medical/healthcare
const dentalPhotos = [
  'photo-1588776814546-1ffcf47267a5',
  'photo-1629909613654-28e377c37b09',
  'photo-1606811841689-23dfddce3e95',
  'photo-1598256989800-fe5f95da9787',
  'photo-1579684385127-1ef15d508118',
  'photo-1588776814546-1ffcf47267a5'
];

async function checkIds(ids) {
  for (const id of ids) {
    const url = `https://images.unsplash.com/${id}?w=400&h=300&fit=crop&auto=format&q=80`;
    try {
      const res = await fetch(url);
      console.log(id, res.status, res.headers.get('content-type'));
    } catch (e) {
      console.log(id, 'ERROR:', e.message);
    }
  }
}

checkIds(dentalPhotos);
