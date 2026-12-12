import { BUILT_IN_SPECIES } from '../../domain/constants'
import type { Pet } from '../../domain/types'
import { CUSTOM_SPECIES } from './dictionaries'
import { generatePet } from './generatePet'

export interface PetsDataset {
  /** Все питомцы, от новых к старым. */
  get(locale: string): ReadonlyArray<Pet>
  getSpecies(): ReadonlyArray<string>
}

export class MockPetsDataset implements PetsDataset {
  private readonly total: number
  private readonly cache = new Map<string, ReadonlyArray<Pet>>()

  constructor(total: number) {
    this.total = total
  }

  get(locale: string): ReadonlyArray<Pet> {
    const cached = this.cache.get(locale)
    if (cached) return cached

    const pets = Array.from({ length: this.total }, (_, index) => generatePet(index, locale))
    this.cache.set(locale, pets)
    return pets
  }

  getSpecies(): ReadonlyArray<string> {
    return [...BUILT_IN_SPECIES, ...CUSTOM_SPECIES]
  }
}
