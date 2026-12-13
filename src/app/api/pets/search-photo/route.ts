import { embedImages } from '@/features/pets/photoSearch/embed'
import { neon } from '@neondatabase/serverless'
import { type NextRequest, NextResponse } from 'next/server'

/** Меньше значение, строже отбор. Подбирается по логу расстояний. */
const MAX_DISTANCE = 0.5

export const POST = async (request: NextRequest) => {
  const body = await request.json().catch(() => null)
  const image: unknown = body?.image
  if (typeof image !== 'string' || !image.startsWith('data:image/jpeg;base64,') || image.length > 2_000_000) {
    return NextResponse.json({ error: 'Invalid image' }, { status: 400 })
  }
  const species = body.species === 'cat' || body.species === 'dog' ? body.species : null

  const [vector] = await embedImages([{ type: 'image_base64', image_base64: image }], 'query')
  const sql = neon(process.env.DATABASE_URL!)

  const rows = (await sql`
    select p.id::text as id, p.name, p.species, p.color, p.age_months as "ageMonths",
           p.description, p.district, p.status, p.photos, p.lost_at as "lostAt",
           min(f.embedding <=> ${JSON.stringify(vector)}::vector) as distance
    from pets p
    join pet_photos f on f.pet_id = p.id
    where p.approved and (${species}::text is null or p.species = ${species})
    group by p.id
    order by distance
    limit 12`) as Array<{ id: string; distance: number }>

  console.log('[photo-search]', rows.map((r) => `${r.id}: ${r.distance.toFixed(3)}`).join(', '))

  return NextResponse.json({ items: rows.filter((r) => r.distance <= MAX_DISTANCE) })
}