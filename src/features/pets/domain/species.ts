import { BUILT_IN_SPECIES } from './constants'

export type BuiltInSpecies = (typeof BUILT_IN_SPECIES)[number]

export const isBuiltInSpecies = (value: string): value is BuiltInSpecies =>
  (BUILT_IN_SPECIES as ReadonlyArray<string>).includes(value)

