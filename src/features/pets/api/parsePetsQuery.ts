import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import {
  BELGRADE_DISTRICTS,
  DEFAULT_PAGE_LIMIT,
  MAX_PAGE_LIMIT,
  MAX_SEARCH_LENGTH,
  MAX_SPECIES_LENGTH,
  PET_STATUSES,
  SORT_ORDERS,
} from '../domain/constants'
import type { PetsQuery } from '../domain/types'

const MAX_SPECIES_SELECTED = 20

const pickOneOf = <T extends string>(allowed: ReadonlyArray<T>, value: string | null) =>
  allowed.find((item) => item === value)

const parseLimit = (value: string | null): number => {
  const parsed = Number.parseInt(value ?? '', 10)
  if (Number.isNaN(parsed)) return DEFAULT_PAGE_LIMIT
  return Math.min(Math.max(parsed, 1), MAX_PAGE_LIMIT)
}

/** Мягкий разбор: неизвестные значения игнорируются. Используется и в API, и для URL страницы. */
export const parsePetsQuery = (params: URLSearchParams): PetsQuery => {
  const locale = params.get('locale')
  const species = params
    .getAll('species')
    .map((value) => value.trim().slice(0, MAX_SPECIES_LENGTH))
    .filter(Boolean)
  const districts = params.getAll('district')

  return {
    q: params.get('q')?.trim().slice(0, MAX_SEARCH_LENGTH) || undefined,
    // порядок фиксирован, чтобы одинаковый выбор давал один ключ кэша
    species: [...new Set(species)].sort().slice(0, MAX_SPECIES_SELECTED),
    district: BELGRADE_DISTRICTS.filter((district) => districts.includes(district)),
    status: pickOneOf(PET_STATUSES, params.get('status')),
    sort: pickOneOf(SORT_ORDERS, params.get('sort')),
    cursor: params.get('cursor') ?? undefined,
    limit: parseLimit(params.get('limit')),
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
  }
}
