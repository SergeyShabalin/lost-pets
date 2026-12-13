import { parsePetsQuery } from '@/features/pets/api/parsePetsQuery'
import { BELGRADE_DISTRICTS, PET_STATUSES } from '@/features/pets/domain/constants'
import { embedImages } from '@/features/pets/photoSearch/embed'
import { getPetsRepository } from '@/features/pets/repositories/getPetsRepository'
import { neon } from '@neondatabase/serverless'
import { after, type NextRequest, NextResponse } from 'next/server'

const CACHE_CONTROL = 'public, s-maxage=30, stale-while-revalidate=300'
const MAX_PHOTOS = 5

export const GET = async (request: NextRequest) => {
  const query = parsePetsQuery(request.nextUrl.searchParams)
  const page = await getPetsRepository().list(query)

  return NextResponse.json(page, { headers: { 'Cache-Control': CACHE_CONTROL } })
}

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

export const POST = async (request: NextRequest) => {
  const url = process.env.DATABASE_URL
  const endpoint = process.env.IMAGEKIT_URL_ENDPOINT?.replace(/\/$/, '')
  if (!url || !endpoint) return NextResponse.json({}, { status: 500 })

  const body = await request.json().catch(() => null)

  const species = text(body?.species, 40)
  const color = text(body?.color, 40)
  const description = text(body?.description, 1000)
  const district = BELGRADE_DISTRICTS.find((item) => item === body?.district)
  const status = PET_STATUSES.find((item) => item === body?.status)
  const date = new Date(text(body?.date, 10))
  const age = Number(body?.ageYears)
  const photos: Array<unknown> = Array.isArray(body?.photos) ? body.photos : []
  const validPhotos =
    photos.length >= 1 &&
    photos.length <= MAX_PHOTOS &&
    photos.every((p) => typeof p === 'string' && p.startsWith(`${endpoint}/`))

  // website — скрытое поле-ловушка для ботов
  if (
    body?.website ||
    !species ||
    !color ||
    !description ||
    !district ||
    !status ||
    Number.isNaN(date.getTime()) ||
    date.getTime() > Date.now() ||
    !validPhotos
  ) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
  }

  const ageMonths = body.ageYears && age >= 0 && age <= 40 ? Math.round(age * 12) : null
  const urls = photos as Array<string>
  const sql = neon(url)

  const rows = (await sql`
    insert into pets (name, species, color, age_months, description, district, status, photos, lost_at)
    values (${text(body.name, 40) || '—'}, ${species}, ${color}, ${ageMonths},
            ${description}, ${district}, ${status}, ${urls}, ${date.toISOString()})
    returning id`) as Array<{ id: string }>
  const petId = rows[0].id

  // индексация фото после ответа: её сбой не должен мешать публикации
  after(async () => {
    try {
      const vectors = await embedImages(
        urls.map((photo) => ({ type: 'image_url', image_url: photo })),
        'document'
      )
      for (const [i, vector] of vectors.entries()) {
        await sql`
          insert into pet_photos (url, pet_id, embedding)
          values (${urls[i]}, ${petId}, ${JSON.stringify(vector)}::vector)
          on conflict do nothing`
      }
    } catch (error) {
      console.error('[photo-index]', error)
    }
  })

  return NextResponse.json({}, { status: 201 })
}
