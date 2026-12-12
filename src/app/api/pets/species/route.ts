import { getPetsRepository } from '@/features/pets/repositories/getPetsRepository'
import { NextResponse } from 'next/server'

const CACHE_CONTROL = 'public, s-maxage=300, stale-while-revalidate=3600'

export const GET = async () => {
  const items = await getPetsRepository().getSpecies()

  return NextResponse.json({ items }, { headers: { 'Cache-Control': CACHE_CONTROL } })
}
