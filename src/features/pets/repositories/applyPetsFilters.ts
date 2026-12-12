import type { Searcher } from '@/shared/search/types'
import type { Pet, PetsQuery } from '../domain/types'
import { PET_SEARCH_FIELDS } from '../search/petSearchFields'

/** pets приходят от новых к старым. */
export const applyPetsFilters = (
  pets: ReadonlyArray<Pet>,
  { q, species, district, status, sort }: PetsQuery,
  searcher: Searcher
): Array<Pet> => {
  const matcher = q ? searcher.compile(q) : null
  const found: Array<{ pet: Pet; score: number }> = []

  for (const pet of pets) {
    if (species?.length && !species.includes(pet.species)) continue
    if (district?.length && !district.includes(pet.district)) continue
    if (status && pet.status !== status) continue

    const score = matcher ? matcher.score(pet, PET_SEARCH_FIELDS) : 1
    if (score > 0) found.push({ pet, score })
  }

  if (sort === 'old') found.reverse()
  else if (!sort && matcher) found.sort((a, b) => b.score - a.score)

  return found.map(({ pet }) => pet)
}
