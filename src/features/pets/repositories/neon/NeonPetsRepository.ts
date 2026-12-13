import type { Searcher } from '@/shared/search/types'
import { neon } from '@neondatabase/serverless'
import { BUILT_IN_SPECIES } from '../../domain/constants'
import type { Pet, PetsPage, PetsQuery } from '../../domain/types'
import { applyPetsFilters } from '../applyPetsFilters'
import { decodeCursor, encodeCursor } from '../cursor'
import type { PetsRepository } from '../PetsRepository'

const CACHE_MS = 60_000

const SELECT = `
  select id::text as id, name, species, color, age_months as "ageMonths",
         description, district, status, photos, lost_at as "lostAt"
  from pets
  where approved
    and (cardinality($1::text[]) = 0 or species = any($1::text[]))
    and (cardinality($2::text[]) = 0 or district = any($2::text[]))
    and ($3::text is null or status = $3::text)`

export class NeonPetsRepository implements PetsRepository {
  private readonly sql: ReturnType<typeof neon>
  private readonly searcher: Searcher
  private cache: { expiresAt: number; pets: Promise<Array<Pet>> } | undefined

  constructor(url: string, searcher: Searcher) {
    this.sql = neon(url)
    this.searcher = searcher
  }

  async list(query: PetsQuery): Promise<PetsPage> {
    const { q, species, district, status, sort, limit } = query
    const offset = decodeCursor(query.cursor)

    let rows: Array<Pet>

    if (q) {
      // умный поиск работает в коде по кэшированному списку
      const all = await this.loadAll()
      rows = applyPetsFilters(all, query, this.searcher).slice(offset, offset + limit + 1)
    } else {
      const direction = sort === 'old' ? 'asc' : 'desc'
      rows = await this.select(
        `${SELECT} order by published_at ${direction}, id ${direction} limit $4 offset $5`,
        [species ?? [], district ?? [], status ?? null, limit + 1, offset]
      )
    }

    return {
      items: rows.slice(0, limit),
      nextCursor: rows.length > limit ? encodeCursor(offset + limit) : null,
    }
  }

  async getSpecies(): Promise<ReadonlyArray<string>> {
    const rows = (await this.sql.query(
      'select distinct species from pets where approved order by 1'
    )) as Array<{ species: string }>

    return [...new Set([...BUILT_IN_SPECIES, ...rows.map((row) => row.species)])]
  }

  private loadAll(): Promise<Array<Pet>> {
    if (!this.cache || Date.now() > this.cache.expiresAt) {
      const pets = this.select(`${SELECT} order by published_at desc, id desc`, [[], [], null])
      // ошибку не кэшируем
      pets.catch(() => (this.cache = undefined))
      this.cache = { expiresAt: Date.now() + CACHE_MS, pets }
    }

    return this.cache.pets
  }

  private async select(text: string, params: Array<unknown>): Promise<Array<Pet>> {
    const rows = (await this.sql.query(text, params)) as Array<
      Omit<Pet, 'lostAt'> & { lostAt: Date }
    >

    return rows.map((row) => ({ ...row, lostAt: new Date(row.lostAt).toISOString() }))
  }
}