const queries = [
  'Ethiopian coffee ceremony',
  'Dental clinic examination dentist',
  'Ophthalmologist eye examination',
  'Pharmacy shelves medicine',
  'Medical laboratory microscope',
  'Smartphone repair soldering electronics',
  'Barber hair cut salon',
  'Simien Mountains landscape walia',
  'Fasil Ghebbi Gondar castle',
  'Habesha kemis traditional dress',
  'Construction site building modern',
  'Plumber repair pipes',
  'Electrician circuit breaker wiring'
];

async function run() {
  for (const q of queries) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrnamespace=6&gsrlimit=3&prop=imageinfo&iiprop=url|mime&format=json`;
    const res = await fetch(url, { headers: { 'User-Agent': 'GondarApp/1.0 (info@gebeta.et)' } });
    const data = await res.json();
    const items = data.query?.pages ? Object.values(data.query.pages).map(p => p.title.replace('File:', '')) : [];
    console.log(`\nQuery: "${q}" (${items.length} hits)`);
    items.forEach(t => console.log('  -', t));
  }
}

run();
