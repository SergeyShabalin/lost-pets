import { defaultSearcher } from '@/shared/search/createSearcher'
import { MockPetsDataset } from './mock/MockPetsDataset'
import { MockPetsRepository } from './mock/MockPetsRepository'
import { NeonPetsRepository } from './neon/NeonPetsRepository'
import type { PetsRepository } from './PetsRepository'

const MOCK_TOTAL_PETS = 2400

const createRepository = (): PetsRepository => {
  const source = process.env.PETS_DATA_SOURCE ?? 'mock'
  console.log('[pets] источник данных:', source)

  if (source === 'mock') {
    return new MockPetsRepository(new MockPetsDataset(MOCK_TOTAL_PETS), defaultSearcher)
  }

  if (source === 'neon') {
    const url = process.env.DATABASE_URL
    if (!url) throw new Error('DATABASE_URL is not set')
    return new NeonPetsRepository(url, defaultSearcher)
  }

  throw new Error(`Unsupported PETS_DATA_SOURCE: "${source}"`)
}

let repository: PetsRepository | undefined

export const getPetsRepository = (): PetsRepository => (repository ??= createRepository())
