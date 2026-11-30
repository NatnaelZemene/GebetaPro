import 'dotenv/config'
import pg from 'pg'

const p = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })

try {
  console.log('=== GONDAR DATASET DATABASE VERIFICATION ===\n')

  // 1. Total profiles
  const totalRes = await p.query("SELECT count(*) FROM profiles WHERE city = 'Gondar'")
  const totalCount = parseInt(totalRes.rows[0].count, 10)
  console.log(`1. Total Gondar Profiles in Database: ${totalCount} (Target: > 200) -> ${totalCount >= 200 ? 'PASS [OK]' : 'FAIL [X]'}`)

  // 2. Verified status & published status
  const statusRes = await p.query(`
    SELECT 
      count(*) FILTER (WHERE is_verified = true) as verified_count,
      count(*) FILTER (WHERE is_published = true) as published_count,
      avg(completion_score)::numeric(5,2) as avg_score
    FROM profiles WHERE city = 'Gondar'
  `)
  console.log(`2. Profile Verification & Quality:`, statusRes.rows[0])

  // 3. Category Breakdown
  const catBreakdown = await p.query(`
    SELECT 
      COALESCE(parent.name, c.name) as broad_category,
      c.name as subcategory,
      c.slug,
      count(p.id) as profile_count
    FROM profiles p
    JOIN categories c ON c.id = p.category_id
    LEFT JOIN categories parent ON parent.id = c.parent_id
    WHERE p.city = 'Gondar'
    GROUP BY broad_category, c.name, c.slug
    ORDER BY broad_category, profile_count DESC
  `)
  console.log('\n3. Category Distribution:')
  console.table(catBreakdown.rows)

  // 4. Broad Group Aggregates (Target >= 15 in each of the 14 groups)
  const groupAggregates = await p.query(`
    SELECT 
      COALESCE(parent.name, c.name) as group_name,
      count(p.id) as total_in_group
    FROM profiles p
    JOIN categories c ON c.id = p.category_id
    LEFT JOIN categories parent ON parent.id = c.parent_id
    WHERE p.city = 'Gondar'
    GROUP BY group_name
    ORDER BY total_in_group DESC
  `)
  console.log('\n4. Broad Category Group Totals:')
  console.table(groupAggregates.rows)

  // 5. Child records coverage
  const childStats = await p.query(`
    SELECT 
      (SELECT count(*) FROM social_links sl JOIN profiles p ON p.id = sl.profile_id WHERE p.city = 'Gondar') as total_social_links,
      (SELECT count(*) FROM profile_images pi JOIN profiles p ON p.id = pi.profile_id WHERE p.city = 'Gondar') as total_gallery_images,
      (SELECT count(*) FROM business_hours bh JOIN profiles p ON p.id = bh.profile_id WHERE p.city = 'Gondar') as total_business_hours,
      (SELECT count(*) FROM profile_services_offered ps JOIN profiles p ON p.id = ps.profile_id WHERE p.city = 'Gondar') as total_services_offered,
      (SELECT count(*) FROM profile_products pr JOIN profiles p ON p.id = pr.profile_id WHERE p.city = 'Gondar') as total_products,
      (SELECT count(*) FROM profile_posts po JOIN profiles p ON p.id = po.profile_id WHERE p.city = 'Gondar') as total_posts,
      (SELECT count(*) FROM portfolio_items pi JOIN profiles p ON p.id = pi.profile_id WHERE p.city = 'Gondar') as total_portfolios,
      (SELECT count(*) FROM profile_achievements pa JOIN profiles p ON p.id = pa.profile_id WHERE p.city = 'Gondar') as total_achievements
  `)
  console.log('\n5. Child Records Summary:')
  console.table(childStats.rows)

  // 6. Hotel verification list
  const hotels = await p.query(`
    SELECT p.display_name, p.area, p.contact_phone, p.website_url, p.latitude, p.longitude
    FROM profiles p
    JOIN categories c ON c.id = p.category_id
    WHERE p.city = 'Gondar' AND c.slug = 'hotels'
    ORDER BY p.display_name
  `)
  console.log(`\n6. Verified Hotels in Gondar (${hotels.rows.length} properties):`)
  console.table(hotels.rows.map(h => ({ Name: h.display_name, Area: h.area, Phone: h.contact_phone })))

} finally {
  await p.end()
}
