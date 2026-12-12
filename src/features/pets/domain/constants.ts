export const PET_STATUSES = ['lost', 'found', 'seeking_owner'] as const
export type PetStatus = (typeof PET_STATUSES)[number]

/** Общины Белграда. Названия берутся из переводов (namespace Districts). */
export const BELGRADE_DISTRICTS = [
  'stari-grad',
  'vracar',
  'zvezdara',
  'savski-venac',
  'palilula',
  'vozdovac',
  'rakovica',
  'cukarica',
  'novi-beograd',
  'zemun',
  'surcin',
  'grocka',
  'barajevo',
  'lazarevac',
  'mladenovac',
  'obrenovac',
  'sopot',
] as const
export type District = (typeof BELGRADE_DISTRICTS)[number]

export const SORT_ORDERS = ['new', 'old'] as const
export type SortOrder = (typeof SORT_ORDERS)[number]

/** Виды с переводом. Любые другие хранятся строкой «как введено». */
export const BUILT_IN_SPECIES = ['cat', 'dog'] as const

export const DEFAULT_SORT = 'new' as const satisfies SortOrder
export const DEFAULT_PAGE_LIMIT = 24
export const MAX_PAGE_LIMIT = 48
export const MAX_SEARCH_LENGTH = 100
export const MAX_SPECIES_LENGTH = 40
