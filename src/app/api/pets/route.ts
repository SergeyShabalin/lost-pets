import { parsePetsQuery } from '@/features/pets/api/parsePetsQuery'
import { getPetsRepository } from '@/features/pets/repositories/getPetsRepository'
import { type NextRequest, NextResponse } from 'next/server'

const CACHE_CONTROL = 'public, s-maxage=30, stale-while-revalidate=300'

export const GET = async (request: NextRequest) => {
  const query = parsePetsQuery(request.nextUrl.searchParams)
  const page = await getPetsRepository().list(query)

  return NextResponse.json(page, { headers: { 'Cache-Control': CACHE_CONTROL } })
}

/** Контракт под реальные данные уже зафиксирован, реализация появится вместе с БД. */
export const POST = () =>
  NextResponse.json({ error: 'Creating pets is not implemented yet' }, { status: 501 })
