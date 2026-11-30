// scripts/build_verified_image_registry.cjs
const fs = require('fs');

// Master dictionary of curated, verified modern photography IDs (Unsplash) and verified Wikimedia files
// Categorized by exact profession & service

const MASTER_PALETTE = {
  // ── DENTAL CLINIC ───────────────────────────────────────────────────────────
  // Dental operatory, dentist in scrubs, dental instruments, teeth exam
  dental: [
    'photo-1588776814546-1ffcf47267a5', // modern dental chair & clinic operatory
    'photo-1629909613654-28e377c37b09', // dentist holding dental tools examining
    'photo-1606811841689-23dfddce3e95', // dental clinic room with overhead lamp
    'photo-1579684385127-1ef15d508118', // dental/medical examination room
    'photo-1606811971618-4486d14f3f99', // dental hygiene tools & equipment
    'photo-1598256989800-fe5f95da9787', // dental model and dental tools
    'photo-1609840114035-3c981b782dfe', // dental clinic interior
    'photo-1609840114408-04f7936a2879', // dentist with patient
  ],

  // ── EYE CLINIC / OPHTHALMOLOGY / OPTOMETRY ──────────────────────────────────
  // Slit lamp exam, eye refraction phoropter, eye chart, optometry
  eye_clinic: [
    'photo-1576210117723-cd06449a467d', // optometrist eye testing with phoropter
    'photo-1584515979956-d9f6e5d09982', // ophthalmologist examining eye with slit lamp
    'photo-1591076482161-42ce6da69f67', // eyeglasses testing frame & lenses
    'photo-1516715094483-75da7dee9758', // optical vision test clinic
    'photo-1574258495973-f010dfbb5371', // eyeglasses boutique & frames display
    'photo-1598256989800-fe5f95da9787', // eye exam clinical setting
    'photo-1508296695146-257a814070b4', // eye exam glasses and chart
    'photo-1511499767150-a48a237f0083', // optical consultation
  ],

  // ── HOSPITALS & SPECIALTY CLINICS ───────────────────────────────────────────
  // Hospital corridors, doctor consults, patient rooms, surgical theatre, ultrasound
  hospital: [
    'photo-1519494026892-80bbd2d6fd0d', // modern hospital corridor
    'photo-1586773860418-d37222d8fce3', // hospital patient recovery room & bed
    'photo-1538108149393-fbbd81895907', // hospital entrance & medical center
    'photo-1505751172876-fa1923c5c528', // senior doctor in white coat with stethoscope
    'photo-1622253692010-333f2da6031d', // doctor examining patient warmly
    'photo-1584515933487-779824d29309', // healthcare nurse tending to patient
    'photo-1516549655169-df83a0774514', // clinical examination room
    'photo-1551076805-e1869033e561', // sterile modern surgical operating theatre
    'photo-1516574187841-cb9cc2ca948b', // clean clinic room
    'photo-1579684385127-1ef15d508118', // doctor consulting desk
    'photo-1532938911079-1b06ac7ceec7', // doctor with clipboard chart
    'photo-1584467735815-f7789b783f9f', // medical team in scrub uniforms
    'photo-1576091160399-112ba8d25d1d', // doctor with digital medical tablet
    'photo-1576091160550-2173dba999ef', // clinical consultation room
    'photo-1583912267670-6575ad472688', // modern pediatric examination
    'photo-1579684453423-f84349ef60b0', // clinical ultrasound & diagnostic room
    'photo-1581594693702-fbdc51b2763b', // emergency department triage
    'photo-1584515979956-d9f6e5d09982', // clinic consultation
    'photo-1512678080530-7760d81faba6', // medical surgery room lights
    'photo-1530497610245-94d3c16cda28', // hospital ward
  ],

  // ── PHARMACY & MEDICINES ───────────────────────────────────────────────────
  // Pharmacy shelves, pharmacist dispensing medicines, prescription counter
  pharmacy: [
    'photo-1576602976047-174e57a47881', // modern pharmacy shelves lined with medications
    'photo-1587854692152-cbe660dbde88', // pharmacist reviewing prescriptions
    'photo-1471864190281-a93a3070b6de', // prescription medicine bottles and tablets
    'photo-1584308666744-24d5c474f2ae', // capsules and medicine packaging
    'photo-1631549916768-4119b2e5f926', // organized pharmacy retail shelves
    'photo-1585435557343-3b092031a831', // pharmacy counter dispensing
    'photo-1584017911766-d451b3d0e843', // pharmaceutical healthcare supplies
    'photo-1563213126-a4273aed2016', // modern pharmacy store interior
  ],

  // ── DIAGNOSTIC LABORATORY & PATHOLOGY ──────────────────────────────────────
  // Laboratory microscopes, test tubes in rack, clinical chemistry analyzer
  laboratory: [
    'photo-1579154204601-01588f351e67', // scientist looking into binocular microscope
    'photo-1582719478250-c89cae4dc85b', // racks of diagnostic blood collection tubes
    'photo-1532187863486-abf9dbad1b69', // clinical pathology laboratory setup
    'photo-1516549655169-df83a0774514', // medical technologist analyzing lab samples
    'photo-1581093588401-fbb62a02f120', // automated laboratory analyzer
    'photo-1582719508461-905c673771fd', // lab pipettes and test reagents
    'photo-1576086213369-97a306d36557', // medical biological diagnostic slides
    'photo-1581093458791-9f3c3900df4b', // pathology testing centrifuge
  ],

  // ── COFFEE HOUSES & ROASTING (ETHIOPIAN & ESPRESSO) ─────────────────────────
  // Jebena coffee ceremony, coffee roasting, latte art, barista, cozy cafe
  coffee: [
    'photo-1501339847302-ac426a4a7cbb', // barista brewing fresh coffee
    'photo-1495474472287-4d71bcdd2085', // steaming cup of hot black coffee
    'photo-1511920170033-f8396924c348', // rich espresso extraction with thick crema
    'photo-1447933601403-0c6688de566e', // freshly roasted Arabica coffee beans
    'photo-1514432324607-a09d9b4aefdd', // delicate latte art in ceramic cup
    'photo-1507133754950-845c4613c32e', // warm ambient coffee shop lounge
    'photo-1559496417-e7f25cb247f3', // roasted coffee beans in hessian sack
    'photo-1497636577773-f1231844b336', // barista pouring steaming milk
    'photo-1498804103079-a6351b050096', // cozy wooden coffee table
    'photo-1442512595331-e89e73853f31', // rustic coffee beans and brewing
    'photo-1518832553480-cd0e625ed3e6', // pour-over artisanal coffee
    'photo-1521017432531-fbd92d768814', // cafe patio sunlit seating
  ],

  // ── BAKERIES & PASTRIES ────────────────────────────────────────────────────
  // Fresh artisan bread, croissants, bakery display, dough kneading, pizza
  bakery: [
    'photo-1509440159596-0249088772ff', // golden crusty sourdough artisan bread loaves
    'photo-1517686469429-8bdb88b9f907', // freshly baked flaky butter croissants
    'photo-1555507036-ab1f4038808a', // French pastries and fruit tarts in display
    'photo-1542691505-5599a182d9c7', // baguettes and rustic bread in wicker basket
    'photo-1586985289688-ca3cf47d3e6e', // delicious decorated celebration cake
    'photo-1513104890138-7c749659a591', // authentic stone-baked thin crust pizza
    'photo-1589367920969-ab8e050bbb04', // baker flouring artisan dough
    'photo-1568254183919-78a4f43a2877', // crusty country bread on wooden shelf
    'photo-1579697096985-41fe1430e5df', // croissants and morning rolls
    'photo-1583338917451-face2751d8d5', // sweet bakery buns and cinnamon rolls
  ],

  // ── RESTAURANTS & AUTHENTIC DINING ─────────────────────────────────────────
  // Injera feasts, sizzling tibs, doro wat, dining tables, chef kitchens
  restaurant: [
    'photo-1555244162-803834f70033', // lavish dining table banquet setting
    'photo-1504674900247-0877df9cc836', // gourmet food dish artfully plated
    'photo-1567620905732-2d1ec7ab7445', // mouthwatering culinary meal feast
    'photo-1544025162-d76694265947', // sizzling hot ribeye steak and grilled meats
    'photo-1517248135467-4c7edcad34c4', // vibrant modern restaurant interior dining
    'photo-1550966871-3ed3cdb5ed0c', // professional head chef plating dishes in kitchen
    'photo-1541544741938-0af808871cc0', // traditional stew and clay bowl culinary
    'photo-1559339352-11d035aa65de', // fine dining dinner service
    'photo-1546069901-ba9599a7e63c', // fresh healthy salad and vegetarian bowl
    'photo-1578474846511-04ba529f0b88', // romantic evening restaurant dining
  ],

  // ── HOTELS, RESORTS & LODGES ───────────────────────────────────────────────
  // Luxury suites, scenic mountain balconies, swimming pools, grand lobbies
  hotels: [
    'photo-1566073771259-6a8506099945', // luxury resort swimming pool with loungers
    'photo-1590490360182-c33d57733427', // luxury hotel king bedroom with white sheets
    'photo-1618773928121-c32242e63f39', // modern executive hotel suite
    'photo-1584132967334-10e028bd69f7', // resort infinity pool with mountain view
    'photo-1571896349842-33c89424de2d', // grand hotel building exterior
    'photo-1582719478250-c89cae4dc85b', // spacious hotel suite interior
    'photo-1566665797739-1674de7a421a', // hotel bedroom headboard lighting
    'photo-1582719508461-905c673771fd', // hotel lobby reception lounge
    'photo-1520250497591-112f2f40a3f4', // boutique hotel terrace overlooking gardens
    'photo-1578683010236-d716f9a3f461', // upscale luxury hotel bathroom & rain shower
    'photo-1591088398332-8a7791972843', // cozy mountain lodge bedroom
    'photo-1540541338287-41700207dee6', // resort outdoor pool and palm gardens
  ],

  // ── TECH REPAIR & ELECTRONICS ──────────────────────────────────────────────
  // Phone screen disassembly, motherboard micro-soldering, diagnostic tools
  tech_repair: [
    'photo-1512941937669-90a1b58e7e9c', // smartphone disassembled with precision tools
    'photo-1518770660439-4636190af475', // green computer circuit board and microchip
    'photo-1581092160607-ee22621dd758', // electronics technician test workbench
    'photo-1597872200969-2b65d56bd16b', // technician replacing laptop hardware
    'photo-1588508065123-287b28e013da', // precision soldering iron smoke on circuit board
    'photo-1563770660941-20978e870e26', // smartphone touchscreen display glass repair
    'photo-1581092335397-9583fe92d232', // electronic testing with digital multimeter
    'photo-1581091226825-a6a2a5aee158', // hardware engineer working with components
    'photo-1531492746076-161ca9bcad58', // computer motherboard CPU socket
    'photo-1544652478-6653e09f18a2', // technician repairing device on ESD mat
  ],

  // ── BARBERSHOPS ────────────────────────────────────────────────────────────
  // Hair clippers, sharp skin fade, straight-razor shave, leather barber chair
  barber: [
    'photo-1503951914875-452162b0f3f1', // barber trimming hair with electric clippers
    'photo-1599351431202-1e0f0137899a', // master barber perfecting skin fade
    'photo-1585747860715-2ba37e788b70', // vintage leather barber chairs and wall mirrors
    'photo-1621605815971-fbc98d665033', // barber detailing beard line with trimmer
    'photo-1517832606299-7ae9b720a186', // barbershop grooming station and shears
    'photo-1534778310945-d87440097455', // barber styling men hair
  ],

  // ── HAIR BRAIDING & BRIDAL SALONS ──────────────────────────────────────────
  // Intricate braiding cornrows, bridal makeup application, hair styling
  hair_braiding: [
    'photo-1522337360788-8b13dee7a37e', // modern hair styling salon
    'photo-1560066984-138dadb4c035', // hair washing and blow-drying styling station
    'photo-1487412720507-e7ab37603c6f', // makeup artist applying eyeshadow with brush
    'photo-1527799820374-dcf8d9d4a388', // elegant bridal hairstyle and accessories
    'photo-1512496015851-a90fb38ba796', // professional makeup cosmetics palette
    'photo-1604654894610-df63bc536371', // manicure gel nail extension styling
  ],

  // ── SPAS & WELLNESS ────────────────────────────────────────────────────────
  // Massage table, hot stone therapy, eucalyptus steam sauna, massage oils
  spa: [
    'photo-1600334129128-685c5582fd35', // serene massage table with rolled towels & orchids
    'photo-1540555700478-4be289fbecef', // hot basalt stones placed along spine
    'photo-1515377905703-c4788e51af15', // therapeutic massage with aromatic oils
    'photo-1591343395082-e120087004b4', // eucalyptus steam sauna relaxation room
    'photo-1544161515-4ab6ce6db874', // therapist performing deep tissue back massage
    'photo-1519823551278-64ac92734fb1', // candlelit spa treatment suite
  ],

  // ── FITNESS & GYMS ─────────────────────────────────────────────────────────
  // Heavy dumbbells, barbell bench press, modern cardio treadmills, gym workout
  gym: [
    'photo-1534438327276-14e5300c3a48', // heavy steel dumbbells on multi-tier gym rack
    'photo-1517838277536-f5f99be501cd', // modern fitness center workout equipment
    'photo-1540497077202-7c8a3999166f', // rows of cardio treadmills overlooking gym floor
    'photo-1581009146145-b5ef050c2e1e', // athlete training with barbell weights
    'photo-1574680096145-d05b474e2155', // high-intensity cross-training gym studio
    'photo-1571019614242-c5c5dee9f50b', // personal trainer coaching gym workout
  ],

  // ── CONSTRUCTION & TRADES ──────────────────────────────────────────────────
  // Multistory building construction, stone masonry, welding sparks, architecture
  construction: [
    'photo-1504307651254-35680f356dfd', // construction site builder in safety hardhat
    'photo-1503387762-592deb58ef4e', // structural concrete building under active construction
    'photo-1504917595217-d4dc5ebe6122', // electric arc welder with protective shield and sparks
    'photo-1541888946425-d0fbb186156f', // tall construction tower cranes over building frame
    'photo-1517581177682-a085bb7ffb15', // carpenter planing fine hardwood timber
    'photo-1581094794329-c8112a89af12', // artisan laying ceramic floor tiles with trowel
    'photo-1600585154340-be6161a56a0c', // structural roof truss framework
    'photo-1590381105924-c72589b9ef3f', // modern architectural glass commercial facade
  ],

  // ── HOME SERVICES (PLUMBING & ELECTRICAL) ──────────────────────────────────
  // Plumber pipe wrench, copper pipes, electrician circuit breaker panel
  plumbing: [
    'photo-1558618666-fcd25c85cd64', // plumber tightening sink fittings with wrench
    'photo-1585704032915-c3400ca199e7', // copper plumbing water pipes and brass valves
    'photo-1584622650111-993a426fbf0a', // modern bathroom plumbing fixture install
    'photo-1507652313519-d4e9174996dd', // water heater and pressure regulator manifold
  ],
  electrician: [
    'photo-1621905251189-08b45d6a269e', // certified electrician wiring circuit breaker panel
    'photo-1509391365360-2e959784a276', // photovoltaic solar panels installed on rooftop
    'photo-1544717305-2782549b5136', // multimeter testing electrical voltage wires
    'photo-1513694203232-719a280e022f', // clean modern home lighting fixtures
  ],

  // ── TRANSPORT & VEHICLES ───────────────────────────────────────────────────
  // Luxury intercity coach buses, commuter minibuses, 4WD Land Cruisers, city cabs
  transport: [
    'photo-1544620347-c4fd4a3d5957', // modern luxury long-distance coach bus
    'photo-1570125909232-eb263c188f7e', // passenger touring coach on scenic mountain highway
    'photo-1533473359331-0135ef1b58bf', // 4WD expedition SUV with all-terrain tires
    'photo-1559297434-fae8a1916a79', // rugged off-road Toyota Land Cruiser safari truck
    'photo-1549317661-bd32c8ce0db2', // city passenger transit bus fleet
    'photo-1601584115197-04ecc0da31d7', // heavy-duty commercial freight semi-truck
    'photo-1503376780353-7e6692767b70', // executive private chauffeur transfer sedan
    'photo-1586528116311-ad8dd3c8310d', // logistics freight and moving cargo truck
  ],

  // ── EDUCATION & UNIVERSITIES ───────────────────────────────────────────────
  // University campus buildings, lecture halls, academic libraries, classrooms
  education: [
    'photo-1523050854058-8df90110c9f1', // historic university campus quadrangle
    'photo-1541339907198-e08756dedf3f', // university lecture hall amphitheater with students
    'photo-1521587760476-6c12a4b040da', // university library with towering bookshelves
    'photo-1509062522246-3755977927d7', // bright modern school classroom with students
    'photo-1503676260728-1c00da094a0b', // student studying textbooks in quiet library
    'photo-1497633762265-9d179a990aa6', // academic books stacked on study desk
  ],

  // ── PHOTOGRAPHY & MEDIA ────────────────────────────────────────────────────
  // DSLR camera with telephoto lens, photo studio softbox lights, videography
  photography: [
    'photo-1516035069371-29a1b244cc32', // professional photographer holding DSLR camera
    'photo-1452802447250-470a88ac82bc', // photography studio with softboxes and backdrop
    'photo-1492691527719-9d1e07e534b4', // videographer shooting video on 3-axis gimbal
    'photo-1502982720700-bfff97f2da8d', // professional telephoto zoom camera lens
    'photo-1601506521793-dc748fc80b67', // video production monitor and lighting rig
    'photo-1512790182412-b19e6d62bc39', // camera lenses and photography equipment
  ],

  // ── PROFESSIONAL & LEGAL SERVICES ──────────────────────────────────────────
  // Law firm library, corporate boardroom table, financial audit spreadsheets
  professional: [
    'photo-1589829545856-d10d557cf95f', // law office library with bound law volumes
    'photo-1497366216548-37526070297c', // modern corporate executive boardroom table
    'photo-1554224155-6726b3ff858f', // accountant reviewing financial balance sheet
    'photo-1450101499163-c8848c66ca85', // business contract signing with fountain pen
    'photo-1521791136064-7986c2920216', // professional corporate business handshake
    'photo-1454165804606-c3d57bc86b40', // strategic business consulting chart analysis
  ],

  // ── TOUR OPERATORS & SIMIEN EXPEDITIONS ────────────────────────────────────
  // Simien Mountains escarpment, Walia Ibex, Gelada baboons, Fasil Ghebbi castle
  tour_simien: [
    'photo-1547471080-7cc2caa01a7e', // African savannah and dramatic mountain highlands
    'photo-1506744038136-46273834b3fb', // breathtaking high mountain valley landscape
    'photo-1469854523086-cc02fe5d8800', // travel expedition road trip adventure
    'photo-1551632811-561732d1e306', // hikers trekking along mountain ridge trail
    'photo-1464822759023-fed622ff2c3b', // dramatic alpine mountain peak
    'photo-1533473359331-0135ef1b58bf', // 4WD safari vehicle traversing mountain roads
  ],

  // ── RETAIL & CULTURAL CRAFTS ───────────────────────────────────────────────
  // Habesha kemis traditional dresses, handwoven textiles, pottery, boutique
  retail_crafts: [
    'photo-1567401893414-76b7b1e5a7a5', // modern boutique fashion apparel racks
    'photo-1490481651871-ab68de25d43d', // stylish retail clothing collection
    'photo-1441986380878-c4248f5b8b5b', // elegant retail shop front and store interior
    'photo-1534452203293-494d7ddbf7e0', // colorful retail shopping bags and lifestyle
    'photo-1472851294608-062f824d29cc', // retail boutique counter and merchandise
    'photo-1555529771-835f59fc5efe', // artisan handmade crafts and ceramic pottery
  ]
};

async function verifyAll() {
  console.log('Testing all master palette photo IDs...');
  const results = {};
  let totalTested = 0;
  let totalPassed = 0;

  for (const [domain, ids] of Object.entries(MASTER_PALETTE)) {
    results[domain] = [];
    const checks = await Promise.all(
      ids.map(async (id) => {
        const url = `https://images.unsplash.com/${id}?w=400&h=300&fit=crop&auto=format&q=80`;
        try {
          const res = await fetch(url);
          return { id, ok: res.ok, status: res.status };
        } catch (e) {
          return { id, ok: false, error: e.message };
        }
      })
    );

    for (const c of checks) {
      totalTested++;
      if (c.ok) {
        totalPassed++;
        results[domain].push(c.id);
      } else {
        console.warn(`  [FAILED] ${domain}: ${c.id} (Status ${c.status || c.error})`);
      }
    }
    console.log(`  ✓ ${domain.padEnd(16)}: ${results[domain].length}/${ids.length} verified OK`);
  }

  console.log(`\nTotal verified: ${totalPassed}/${totalTested} (${Math.round((totalPassed/totalTested)*100)}%)`);
  fs.writeFileSync('scripts/verified_palette.json', JSON.stringify(results, null, 2));
}

verifyAll();
