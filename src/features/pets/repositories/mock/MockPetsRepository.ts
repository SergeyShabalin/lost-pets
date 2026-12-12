import type { Searcher } from '@/shared/search/types'
import type { PetsPage, PetsQuery } from '../../domain/types'
import { applyPetsFilters } from '../applyPetsFilters'
import { decodeCursor, encodeCursor } from '../cursor'
import type { PetsRepository } from '../PetsRepository'
import type { PetsDataset } from './MockPetsDataset'

export class MockPetsRepository implements PetsRepository {
  private readonly dataset: PetsDataset
  private readonly searcher: Searcher

  constructor(dataset: PetsDataset, searcher: Searcher) {
    this.dataset = dataset
    this.searcher = searcher
  }

  async list(query: PetsQuery): Promise<PetsPage> {
    const filtered = applyPetsFilters(this.dataset.get(query.locale), query, this.searcher)
    const ordered = query.sort === 'old' ? filtered.reverse() : filtered

    const offset = decodeCursor(query.cursor)
    const items = ordered.slice(offset, offset + query.limit)
    const next = offset + items.length

    return { items, nextCursor: next < ordered.length ? encodeCursor(next) : null }
  }

  async getSpecies(): Promise<ReadonlyArray<string>> {
    return this.dataset.getSpecies()
  }
}
