const https = require('https');

async function searchWiki(query, limit = 5) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|size|mime&format=json`;
  const res = await fetch(url, { headers: { 'User-Agent': 'GondarApp/1.0 (info@gebeta.et)' } });
  const data = await res.json();
  if (!data.query || !data.query.pages) return [];
  return Object.values(data.query.pages)
    .filter(p => p.imageinfo && p.imageinfo[0] && p.imageinfo[0].mime && p.imageinfo[0].mime.startsWith('image/'))
    .map(p => ({
      title: p.title.replace('File:', ''),
      url: p.imageinfo[0].url
    }));
}

searchWiki('Ethiopian food injera', 5).then(console.log).catch(console.error);
