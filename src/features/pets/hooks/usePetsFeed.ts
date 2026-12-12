import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { type PetsApi, type PetsFeedQuery, petsApi } from '../services/petsApi'
import { petsKeys } from './petsKeys'

export const usePetsFeed = (query: PetsFeedQuery, api: PetsApi = petsApi) =>
  useInfiniteQuery({
    queryKey: petsKeys.feed(query),
    queryFn: ({ pageParam, signal }) => api.list(query, pageParam, signal),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    // при смене фильтров старая лента остаётся на экране, пока грузится новая
    placeholderData: keepPreviousData,
  })
