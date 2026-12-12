import type { PetsFeedQuery } from '../services/petsApi'

export const petsKeys = {
  all: ['pets'] as const,
  feed: (query: PetsFeedQuery) => [...petsKeys.all, 'feed', query] as const,
  species: () => [...petsKeys.all, 'species'] as const,
}
