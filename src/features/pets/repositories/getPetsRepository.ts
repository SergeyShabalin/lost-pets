import { defaultSearcher } from '@/shared/search/createSearcher'
import { MockPetsDataset } from './mock/MockPetsDataset'
import { MockPetsRepository } from './mock/MockPetsRepository'
import type { PetsRepository } from './PetsRepository'

const MOCK_TOTAL_PETS = 2400

const createRepository = (): PetsRepository => {
  const source = process.env.PETS_DATA_SOURCE ?? 'mock'

  if (source === 'mock') {
    return new MockPetsRepository(new MockPetsDataset(MOCK_TOTAL_PETS), defaultSearcher)
  }

  throw new Error(`Unsupported PETS_DATA_SOURCE: "${source}"`)
}

let repository: PetsRepository | undefined

export const getPetsRepository = (): PetsRepository => (repository ??= createRepository())
