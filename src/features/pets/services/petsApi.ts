import type { PetsPage, PetsQuery } from '../domain/types'

export type PetsFeedQuery = Omit<PetsQuery, 'cursor'>

/** Контракт клиента API. Хуки зависят от него, а не от fetch. */
export interface PetsApi {
  list(query: PetsFeedQuery, cursor: string | undefined, signal?: AbortSignal): Promise<PetsPage>
  getSpecies(signal?: AbortSignal): Promise<ReadonlyArray<string>>
}

export const toSearchParams = (query: object): URLSearchParams => {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(query)) {
    for (const item of [value].flat()) {
      if (item !== undefined && item !== '') params.append(key, String(item))
    }
  }

  return params
}

const requestJson = async <T>(url: string, signal?: AbortSignal): Promise<T> => {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
  return (await response.json()) as T
}

export const createPetsApi = (baseUrl = '/api/pets'): PetsApi => ({
  list: (query, cursor, signal) =>
    requestJson<PetsPage>(`${baseUrl}?${toSearchParams({ ...query, cursor })}`, signal),

  getSpecies: async (signal) => {
    const { items } = await requestJson<{ items: Array<string> }>(`${baseUrl}/species`, signal)
    return items
  },
})

export const petsApi = createPetsApi()
