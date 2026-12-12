import type { SearchField } from '@/shared/search/types'
import type { Pet } from '../domain/types'

export const PET_SEARCH_FIELDS: ReadonlyArray<SearchField<Pet>> = [
  { getText: (pet) => pet.name, weight: 1 },
  { getText: (pet) => pet.description, weight: 0.6 },
]

