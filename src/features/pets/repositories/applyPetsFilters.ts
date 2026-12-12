import type { Searcher } from '@/shared/search/types'
import type { Pet, PetsFilters } from '../domain/types'
import { PET_SEARCH_FIELDS } from '../search/petSearchFields'

export const applyPetsFilters = (
  pets: ReadonlyArray<Pet>,
  filters: PetsFilters,
  searcher: Searcher
): Array<Pet> => {
  const matcher = filters.q ? searcher.compile(filters.q) : null

  return pets.filter(
    (pet) =>
      (!filters.species || pet.species === filters.species) &&
      (!filters.district || pet.district === filters.district) &&
      (!filters.status || pet.status === filters.status) &&
      (!matcher || matcher.score(pet, PET_SEARCH_FIELDS) > 0)
  )
}
