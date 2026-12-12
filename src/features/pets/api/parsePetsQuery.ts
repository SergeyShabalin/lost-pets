import { routing } from '@/i18n/routing'
import { hasLocale } from 'next-intl'
import {
  BELGRADE_DISTRICTS,
  DEFAULT_PAGE_LIMIT,
  DEFAULT_SORT,
  MAX_PAGE_LIMIT,
  MAX_SEARCH_LENGTH,
  MAX_SPECIES_LENGTH,
  PET_STATUSES,
  SORT_ORDERS,
} from '../domain/constants'
import type { PetsQuery } from '../domain/types'

const pickOneOf = <T extends string>(allowed: ReadonlyArray<T>, value: string | null) =>
  allowed.find((item) => item === value)

const cleanText = (value: string | null, maxLength: number): string | undefined =>
  value?.trim().slice(0, maxLength) || undefined

const parseLimit = (value: string | null): number => {
  const parsed = Number.parseInt(value ?? '', 10)
  if (Number.isNaN(parsed)) return DEFAULT_PAGE_LIMIT
  return Math.min(Math.max(parsed, 1), MAX_PAGE_LIMIT)
}

/** Мягкий разбор: неизвестные значения игнорируются, чтобы ссылки с мусором в URL не ломали страницу. */
export const parsePetsQuery = (params: URLSearchParams): PetsQuery => {
  const locale = params.get('locale')

  return {
    q: cleanText(params.get('q'), MAX_SEARCH_LENGTH),
    species: cleanText(params.get('species'), MAX_SPECIES_LENGTH),
    district: pickOneOf(BELGRADE_DISTRICTS, params.get('district')),
    status: pickOneOf(PET_STATUSES, params.get('status')),
    sort: pickOneOf(SORT_ORDERS, params.get('sort')) ?? DEFAULT_SORT,
    cursor: params.get('cursor') ?? undefined,
    limit: parseLimit(params.get('limit')),
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
  }
}
