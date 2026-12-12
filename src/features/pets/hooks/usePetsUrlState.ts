'use client'

import { useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { parsePetsQuery } from '../api/parsePetsQuery'
import type { PetsFilters, PetsQuery } from '../domain/types'
import { toSearchParams } from '../services/petsApi'

export type PetsUrlState = PetsFilters & Pick<PetsQuery, 'sort'>

/** Фильтры живут в URL: ссылкой можно поделиться. */
export const usePetsUrlState = () => {
  const { q, species, district, status, sort } = parsePetsQuery(
    new URLSearchParams(useSearchParams().toString())
  )

  const update = useCallback((patch: PetsUrlState) => {
    // читаем адрес в момент вызова, чтобы не затереть соседний фильтр
    const current = parsePetsQuery(new URLSearchParams(window.location.search))
    const { q, species, district, status, sort } = { ...current, ...patch }
    const search = toSearchParams({ q, species, district, status, sort }).toString()

    // без запроса к серверу; Next сам обновит useSearchParams
    window.history.replaceState(null, '', search ? `?${search}` : window.location.pathname)
  }, [])

  return { state: { q, species, district, status, sort }, update }
}
