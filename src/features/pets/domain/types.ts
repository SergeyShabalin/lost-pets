import type { District, PetStatus, SortOrder } from './constants'

export interface Pet {
  id: string
  name: string
  /** 'cat' | 'dog' или произвольная строка. */
  species: string
  color: string
  /** null, если возраст неизвестен. */
  ageMonths: number | null
  description: string
  district: District
  status: PetStatus
  photos: ReadonlyArray<string>
  /** ISO-дата пропажи или находки. */
  lostAt: string
}

export interface PetsFilters {
  q?: string
  species?: ReadonlyArray<string>
  district?: ReadonlyArray<District>
  status?: PetStatus
}

export interface PetsQuery extends PetsFilters {
  /** Без значения: по релевантности при поиске, иначе сначала новые. */
  sort?: SortOrder
  /** Непрозрачный курсор из предыдущего ответа. */
  cursor?: string
  limit: number
  locale: string
}

export interface PetsPage {
  items: ReadonlyArray<Pet>
  nextCursor: string | null
}
