import type { PetStatus } from '../../domain/constants'
import { BELGRADE_DISTRICTS } from '../../domain/constants'
import type { Pet } from '../../domain/types'
import { PLACEHOLDER_COUNT, placeholderUrl } from '../../placeholders/placeholderUrl'
import { CUSTOM_SPECIES, PET_NAMES, getLocaleTexts } from './dictionaries'
import { createRandom, pick, pickWeighted } from './random'

const SEED_MULTIPLIER = 2654435761
/** Фиксированная точка отсчёта: данные не зависят от текущего времени и совпадают между инстансами. */
const NEWEST_PET_AT = Date.UTC(2026, 11, 1, 12)
const HOUR_MS = 3_600_000
const HOURS_BETWEEN_PETS = 3
const PHOTO_STEP = 5 // взаимно просто с PLACEHOLDER_COUNT, фото одного питомца не повторяются

const STATUS_WEIGHTS: ReadonlyArray<readonly [PetStatus, number]> = [
  ['lost', 55],
  ['found', 25],
  ['seeking_owner', 20],
]

const PHOTO_COUNT_WEIGHTS: ReadonlyArray<readonly [number, number]> = [
  [1, 20],
  [2, 30],
  [3, 30],
  [4, 15],
  [5, 5],
]

const pickSpecies = (random: () => number): string =>
  pickWeighted<string>(random, [
    ['cat', 45],
    ['dog', 45],
    [pick(random, CUSTOM_SPECIES), 10],
  ])

/** Питомец по индексу. Индекс 0 самый новый. Поля, не связанные с языком, от локали не зависят. */
export const generatePet = (index: number, locale: string): Pet => {
  const random = createRandom(Math.imul(index + 1, SEED_MULTIPLIER))

  // Сначала всё, что не зависит от языка: порядок вызовов random нельзя менять.
  const name = pick(random, PET_NAMES)
  const species = pickSpecies(random)
  const status = pickWeighted(random, STATUS_WEIGHTS)
  const district = pick(random, BELGRADE_DISTRICTS)
  const ageMonths = random() < 0.15 ? null : Math.floor(random() * 180) + 2
  const photoCount = pickWeighted(random, PHOTO_COUNT_WEIGHTS)
  const firstPhoto = Math.floor(random() * PLACEHOLDER_COUNT)
  const jitterMs = Math.floor(random() * HOURS_BETWEEN_PETS * HOUR_MS)

  const texts = getLocaleTexts(locale)
  const color = pick(random, texts.colors)
  const feature = pick(random, texts.features)
  const circumstance = pick(random, texts.circumstances[status])

  return {
    id: `pet-${index}`,
    name,
    species,
    color,
    ageMonths,
    description: `${feature} ${circumstance}`,
    district,
    status,
    photos: Array.from({ length: photoCount }, (_, i) =>
      placeholderUrl((firstPhoto + i * PHOTO_STEP) % PLACEHOLDER_COUNT)
    ),
    lostAt: new Date(NEWEST_PET_AT - index * HOURS_BETWEEN_PETS * HOUR_MS - jitterMs).toISOString(),
  }
}
