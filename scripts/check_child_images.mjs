import pg from '../backend/node_modules/pg/lib/index.js';

const { Pool } = pg;
const connUrl = new URL(process.env.DATABASE_URL);
if (connUrl.port === '6543') connUrl.port = '5432';

const pool = new Pool({
  connectionString: connUrl.toString(),
  ssl: { rejectUnauthorized: false }
});

async function checkDetails() {
  const client = await pool.connect();
  try {
    const slugs = [
      'jan-tekel-specialty-dental-clinic',
      'gondar-eye-hospital-and-clinic',
      'stadium-medium-clinic-gondar',
      'walia-community-pharmacy',
      'fasiledes-advanced-diagnostic-lab',
      'tomoca-coffee-gondar',
      'the-four-sisters-restaurant',
      'maraki-modern-barber',
      'arada-mobile-care-and-phone-clinic'
    ];

    for (const slug of slugs) {
      const pRes = await client.query('SELECT id, display_name FROM profiles WHERE slug = $1', [slug]);
      if (pRes.rowCount === 0) continue;
      const pid = pRes.rows[0].id;
      const name = pRes.rows[0].display_name;

      const imgsRes = await client.query('SELECT image_url, alt_text FROM profile_images WHERE profile_id = $1 ORDER BY sort_order', [pid]);
      const postsRes = await client.query('SELECT pi.image_url FROM profile_posts pp JOIN post_images pi ON pi.post_id = pp.id WHERE pp.profile_id = $1', [pid]);

      console.log(`\n--------------------------------------------------------`);
      console.log(`[${name}] (${slug})`);
      console.log(`  Gallery (${imgsRes.rowCount}):`, imgsRes.rows.map(r => r.image_url));
      console.log(`  Post Image:`, postsRes.rows.map(r => r.image_url));
    }
  } finally {
    client.release();
    await pool.end();
  }
}

checkDetails().catch(console.error);
