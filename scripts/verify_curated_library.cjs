// Curated candidate photo IDs per domain
const candidates = {
  dental: [
    'photo-1588776814546-1ffcf47267a5',
    'photo-1629909613654-28e377c37b09',
    'photo-1606811841689-23dfddce3e95',
    'photo-1663755489920-5e09f66d011a',
    'photo-1662837625421-5fd8ed6131a0',
    'photo-1579684385127-1ef15d508118'
  ],
  eye_ophthalmology: [
    'photo-1576210117723-cd06449a467d',
    'photo-1584515979956-d9f6e5d09982',
    'photo-1516715094483-75da7dee9758',
    'photo-1591076482161-42ce6da69f67',
    'photo-1574258495973-f010dfbb5371'
  ],
  hospital_doctor: [
    'photo-1519494026892-80bbd2d6fd0d', // modern hospital corridor
    'photo-1586773860418-d37222d8fce3', // hospital bed
    'photo-1538108149393-fbbd81895907', // hospital building
    'photo-1505751172876-fa1923c5c528', // doctor stethoscope
    'photo-1622253692010-333f2da6031d', // doctor consult
    'photo-1584515933487-779824d29309', // patient care
    'photo-1516549655169-df83a0774514', // medical lab/clinic
    'photo-1551076805-e1869033e561'  // surgery room
  ],
  pharmacy: [
    'photo-1586015555751-63c2999df5e0', // medicine shelves
    'photo-1576602976047-174e57a47881', // pharmacy
    'photo-1471864190281-a93a3070b6de', // pills / medicine
    'photo-1587854692152-cbe660dbde88'  // pharmacist / medicines
  ],
  laboratory: [
    'photo-1579154204601-01588f351e67', // microscope
    'photo-1582719478250-c89cae4dc85b', // test tubes
    'photo-1532187863486-abf9dbad1b69', // lab research
    'photo-1516549655169-df83a0774514'  // lab scientist
  ]
};

async function testAll() {
  for (const [key, list] of Object.entries(candidates)) {
    console.log(`\nTesting ${key}:`);
    for (const id of list) {
      const url = `https://images.unsplash.com/${id}?w=400&h=300&fit=crop&auto=format&q=80`;
      try {
        const res = await fetch(url);
        console.log(`  ${id}: ${res.status} ${res.headers.get('content-type')}`);
      } catch (e) {
        console.log(`  ${id}: ERROR ${e.message}`);
      }
    }
  }
}

testAll();
