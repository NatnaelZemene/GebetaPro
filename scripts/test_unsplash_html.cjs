async function testUnsplashSearch(term) {
  const url = `https://unsplash.com/s/photos/${encodeURIComponent(term)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
    }
  });
  console.log('Status for', term, res.status);
  const text = await res.text();
  const photoMatches = [...text.matchAll(/photo-([a-zA-Z0-9_-]+)/g)].map(m => 'photo-' + m[1]);
  const unique = [...new Set(photoMatches)];
  console.log('Found photo IDs:', unique.length, unique.slice(0, 5));
}

testUnsplashSearch('dental-clinic');
