import type { PetsPage, PetsQuery } from '../domain/types'

/** Контракт источника данных. Реализации: mock сейчас, Neon позже. */
export interface PetsRepository {
  list(query: PetsQuery): Promise<PetsPage>
  getSpecies(): Promise<ReadonlyArray<string>>
}
