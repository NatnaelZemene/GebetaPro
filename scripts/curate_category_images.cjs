const fs = require('fs');
const path = require('path');

async function searchWikimedia(query, limit = 20) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime|size|extmetadata&format=json`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'GondarDirectory/2.0 (team@gebeta.et)' } });
    const data = await res.json();
    if (!data.query || !data.query.pages) return [];
    return Object.values(data.query.pages)
      .filter(p => {
        if (!p.imageinfo || !p.imageinfo[0]) return false;
        const info = p.imageinfo[0];
        const mime = info.mime || '';
        const title = p.title.toLowerCase();
        // exclude pdf, tif, webm, ogv, djvu, svg
        if (!mime.startsWith('image/jpeg') && !mime.startsWith('image/png')) return false;
        if (title.endsWith('.pdf') || title.endsWith('.tif') || title.endsWith('.djvu') || title.endsWith('.svg')) return false;
        // exclude drawings, sketches, maps, historical archives before 1980 if possible
        if (title.includes('map') || title.includes('stamp') || title.includes('diagram') || title.includes('plan')) return false;
        // ensure min size
        if (info.width < 500 || info.height < 400) return false;
        return true;
      })
      .map(p => ({
        title: p.title.replace('File:', ''),
        url: p.imageinfo[0].url,
        width: p.imageinfo[0].width,
        height: p.imageinfo[0].height
      }));
  } catch (e) {
    console.error('Search error for', query, e.message);
    return [];
  }
}

async function testCategoryQueries() {
  const tests = [
    { cat: 'Dental', q: 'dental clinic operatory OR "dental chair" OR "dentist examination"' },
    { cat: 'Eye/Ophthalmology', q: 'ophthalmology "slit lamp" OR "eye examination" OR optometrist' },
    { cat: 'Hospital', q: 'hospital ward "intensive care" OR "operating theatre" OR "medical examination"' },
    { cat: 'Pharmacy', q: '"pharmacy shelves" OR "pharmacist" medicine' },
    { cat: 'Laboratory', q: '"laboratory microscope" blood test OR "medical laboratory"' },
    { cat: 'Coffee Ethiopia', q: '"coffee ceremony" Ethiopia OR "Ethiopian coffee" jebena' },
    { cat: 'Bakery', q: 'fresh bread bakery "artisan bread" OR pastries bakery display' },
    { cat: 'Injera / Restaurant', q: 'injera "Ethiopian food" OR "Ethiopian cuisine" wat' },
    { cat: 'Tech Repair', q: '"soldering circuit" OR "electronics repair" OR "phone repair"' },
    { cat: 'Barber', q: 'barber haircut "hair clipper" OR "barbershop chair"' },
    { cat: 'Hair / Braiding', q: 'cornrows hair braiding OR "hair salon" styling' },
    { cat: 'Spa', q: '"massage therapy" spa OR "hot stone massage" OR sauna steam' },
    { cat: 'Gym', q: '"gym dumbbells" OR "fitness gym" weights OR bodybuilding gym' },
    { cat: 'Construction', q: '"building construction" concrete crane OR "steel construction"' },
    { cat: 'Plumbing', q: 'plumber pipes repair wrench OR "copper pipes" plumbing' },
    { cat: 'Electrician', q: 'electrician wiring "circuit breaker" OR "electrical panel"' },
    { cat: 'Transport / Bus', q: '"passenger coach" bus OR "minibus" commuter OR "land cruiser" 4wd' },
    { cat: 'Education', q: '"university lecture hall" OR "college classroom" students OR "university campus"' },
    { cat: 'Law / Professional', q: '"law library" books OR "boardroom meeting" table OR "accountant" office' },
    { cat: 'Simien / Tours', q: '"Simien Mountains" landscape OR "Gelada" OR "Walia ibex" OR "Fasil Ghebbi"' },
    { cat: 'Habesha Kemis / Crafts', q: '"Habesha kemis" OR "Ethiopian traditional dress" OR "Ethiopian pottery"' }
  ];

  for (const t of tests) {
    const hits = await searchWikimedia(t.q, 10);
    console.log(`\n=== ${t.cat} (${hits.length} valid images found) ===`);
    hits.slice(0, 3).forEach(h => console.log(`  - [${h.width}x${h.height}] ${h.title}`));
  }
}

testCategoryQueries();
