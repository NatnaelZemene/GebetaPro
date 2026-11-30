const fs = require('fs');

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function searchWiki(query, limit = 15) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|size&format=json`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'GondarAuthenticMedia/1.0 (info@gebeta.et)' }
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!data.query || !data.query.pages) return [];
    return Object.values(data.query.pages)
      .filter(p => {
        if (!p.imageinfo || !p.imageinfo[0]) return false;
        const info = p.imageinfo[0];
        const mime = info.mime || '';
        const title = p.title.toLowerCase();
        if (!mime.startsWith('image/jpeg') && !mime.startsWith('image/png')) return false;
        if (title.endsWith('.pdf') || title.endsWith('.tif') || title.endsWith('.djvu') || title.endsWith('.svg')) return false;
        if (title.includes('map') || title.includes('stamp') || title.includes('diagram') || title.includes('plan')) return false;
        if (info.width < 500 || info.height < 400) return false;
        return true;
      })
      .map(p => ({
        title: p.title.replace('File:', ''),
        url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.title.replace('File:', ''))}`
      }));
  } catch (e) {
    console.error(`Error querying "${query}":`, e.message);
    return [];
  }
}

async function run() {
  const categories = {
    dental: ['"dental clinic" room', 'dentist "dental chair"', 'dentist examining teeth', 'dental instruments operatory'],
    eye_clinic: ['ophthalmology "slit lamp"', 'optometry "eye exam"', 'phoropter "eye examination"', 'ophthalmologist checking patient'],
    hospital: ['"hospital ward" beds modern', 'doctor stethoscope examination clinic', 'hospital operating room surgery', 'intensive care unit hospital'],
    pharmacy: ['"pharmacy shelves" medicine', 'pharmacist counter prescription', 'modern pharmacy store interior', 'pharmacy medicines packaging'],
    laboratory: ['medical laboratory microscope clinical', 'laboratory blood test tubes', 'clinical chemistry laboratory analyzer'],
    coffee: ['Ethiopian coffee ceremony jebena', 'coffee roasting beans pan Ethiopia', 'coffee ceremony sini cups Addis', 'barista espresso commercial machine'],
    bakery: ['freshly baked artisan bread bakery', 'croissants bakery display showcase', 'baker kneading bread dough worktop', 'artisan sourdough bread loaves'],
    restaurant: ['injera Ethiopian platter doro wat', 'Ethiopian cuisine food injera tibs', 'Ethiopian restaurant dining messob', 'sizzling beef tibs plate'],
    tech_repair: ['smartphone screen repair tools', 'soldering circuit board electronics workbench', 'laptop motherboard repair technician', 'electronics repair workshop tools'],
    barber: ['barber haircut electric clippers fade', 'barber shaving razor beard', 'modern barbershop chair mirrors', 'barber styling hair salon'],
    hair_braiding: ['hair braiding cornrows salon', 'African hair braiding styling salon', 'bridal makeup hair salon vanity'],
    spa: ['massage therapy table towels spa', 'hot stone massage relaxation spa', 'sauna steam room wooden bath'],
    gym: ['gym dumbbells weight rack', 'fitness gym barbell workout equipment', 'gym treadmills exercise room'],
    construction: ['multistory building construction concrete crane', 'stone masonry building wall stone', 'welder steel welding helmet sparks', 'modern commercial building architecture'],
    plumbing: ['plumber wrench pipe repair under sink', 'copper pipes water plumbing manifold', 'bathroom sink installation plumbing'],
    electrician: ['electrician circuit breaker panel wiring', 'electrician testing multimeter probe wires', 'solar panels rooftop installation photovoltaic'],
    transport: ['passenger coach bus intercity', 'minibus commuter passenger van', 'Toyota Land Cruiser 4wd off-road vehicle', 'city taxi cab transport'],
    education: ['university campus quad building', 'university lecture hall amphitheater students', 'academic library books study tables', 'high school classroom desks students'],
    photography: ['photographer DSLR camera telephoto lens', 'photo studio softbox lighting backdrop', 'videographer video camera gimbal', 'camera gear lenses tripod'],
    professional: ['law firm library bookshelves leather', 'corporate boardroom conference table meeting', 'accountant financial audit spreadsheet desk'],
    tour_simien: ['Simien Mountains landscape cliffs Ethiopia', 'Walia ibex Simien Mountains cliff', 'Gelada baboon troop Simien grassland', 'Fasil Ghebbi Gondar royal castle', 'Debre Berhan Selassie church Gondar ceiling']
  };

  const results = {};
  for (const [cat, queries] of Object.entries(categories)) {
    results[cat] = [];
    console.log(`\nHarvesting category: ${cat}...`);
    for (const q of queries) {
      await sleep(1200); // 1.2s delay to prevent rate limit
      const hits = await searchWiki(q, 10);
      for (const h of hits) {
        if (!results[cat].some(x => x.title === h.title)) {
          results[cat].push(h);
        }
      }
    }
    console.log(`  -> Found ${results[cat].length} images for ${cat}`);
  }

  fs.writeFileSync('scripts/harvested_wiki_images.json', JSON.stringify(results, null, 2));
  console.log('\nSaved all to scripts/harvested_wiki_images.json');
}

run();
