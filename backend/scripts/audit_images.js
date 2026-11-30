import 'dotenv/config'
import pg from 'pg'

const p = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
try {
  const profileImgs = await p.query(`
    SELECT pi.image_url, count(*) as repeats
    FROM profile_images pi
    JOIN profiles p ON p.id = pi.profile_id
    WHERE p.city = 'Gondar'
    GROUP BY pi.image_url
    HAVING count(*) > 1
    ORDER BY repeats DESC
    LIMIT 20
  `)
  console.log('Most repeated gallery images:')
  console.table(profileImgs.rows)

  const avatars = await p.query(`
    SELECT avatar_url, count(*) as repeats
    FROM profiles
    WHERE city = 'Gondar'
    GROUP BY avatar_url
    HAVING count(*) > 1
    ORDER BY repeats DESC
    LIMIT 20
  `)
  console.log('Most repeated avatars:')
  console.table(avatars.rows)

  const covers = await p.query(`
    SELECT cover_url, count(*) as repeats
    FROM profiles
    WHERE city = 'Gondar'
    GROUP BY cover_url
    HAVING count(*) > 1
    ORDER BY repeats DESC
    LIMIT 20
  `)
  console.log('Most repeated covers:')
  console.table(covers.rows)
} finally {
  await p.end()
}
