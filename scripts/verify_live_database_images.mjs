import pg from '../backend/node_modules/pg/lib/index.js';

const { Pool } = pg;
const connUrl = new URL(process.env.DATABASE_URL);
if (connUrl.port === '6543') connUrl.port = '5432';

const pool = new Pool({
  connectionString: connUrl.toString(),
  ssl: { rejectUnauthorized: false }
});

async function verify() {
  const client = await pool.connect();
  try {
    console.log('Querying live database records for user-reported profiles...\n');

    const reportedSlugs = [
      'stadium-medium-clinic-gondar',
      'gondar-eye-hospital-and-clinic',
      'ayira-general-hospital',
      'jan-tekel-specialty-dental-clinic',
      'heal-mch-surgery-specialty-center',
      'mulu-gondar-specialized-hospital'
    ];

    const res = await client.query(
      `SELECT slug, display_name, avatar_url, cover_url
       FROM profiles
       WHERE slug = ANY($1::text[])`,
      [reportedSlugs]
    );

    for (const r of res.rows) {
      console.log(`========================================================`);
      console.log(`BUSINESS : ${r.display_name} (${r.slug})`);
      console.log(`AVATAR   : ${r.avatar_url}`);
      console.log(`COVER    : ${r.cover_url}`);
    }

    // Check total profiles count
    const totalRes = await client.query(`SELECT count(*) FROM profiles WHERE city = 'Gondar'`);
    console.log(`\n========================================================`);
    console.log(`TOTAL GONDAR PROFILES IN DATABASE: ${totalRes.rows[0].count}`);

    // Check for any old mismatched construction or 1938 images
    const badRes = await client.query(
      `SELECT count(*) FROM profiles
       WHERE cover_url ILIKE '%ongoing%construction%'
          OR cover_url ILIKE '%AO-Etiopia-1938%'
          OR avatar_url ILIKE '%ongoing%construction%'`
    );
    console.log(`OLD MISMATCHED IMAGES REMAINING IN DB: ${badRes.rows[0].count} (Must be 0)`);
    console.log(`========================================================`);
  } finally {
    client.release();
    await pool.end();
  }
}

verify().catch(console.error);
