async function searchWiki(query, limit = 10) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|extmetadata&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': 'GondarApp/1.0 (info@gebeta.et)' } });
  const data = await res.json();
  if (!data.query || !data.query.pages) return [];
  return Object.values(data.query.pages)
    .filter(p => p.imageinfo && p.imageinfo[0] && p.imageinfo[0].mime && (p.imageinfo[0].mime === 'image/jpeg' || p.imageinfo[0].mime === 'image/png'))
    .map(p => ({
      title: p.title.replace('File:', ''),
      desc: p.imageinfo[0].extmetadata?.ObjectName?.value || p.imageinfo[0].extmetadata?.ImageDescription?.value || '',
      url: p.imageinfo[0].url
    }));
}

async function test() {
  const tests = [
    'Dental clinic',
    'Ophthalmology eye exam',
    'Hospital ward doctor',
    'Ethiopian coffee ceremony',
    'Injera food',
    'Barbershop haircut',
    'Smartphone circuit repair',
    'Luxury hotel bedroom',
    'Simien Mountains National Park'
  ];
  for (const t of tests) {
    const res = await searchWiki(t, 4);
    console.log(`\n=== Query: "${t}" (${res.length}) ===`);
    res.forEach(r => console.log('  -', r.title));
  }
}

test();
