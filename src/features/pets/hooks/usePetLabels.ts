import { useFormatter, useTranslations } from 'next-intl'
import type { District, PetStatus } from '../domain/constants'
import { isBuiltInSpecies } from '../domain/species'

const MONTHS_IN_YEAR = 12

const DATE_KEYS = {
  lost: 'dateLost',
  found: 'dateFound',
  seeking_owner: 'dateSeeking',
} as const satisfies Record<PetStatus, string>

/** Все подписи питомца в одном месте, чтобы компоненты не знали о структуре переводов. */
export const usePetLabels = () => {
  const tSpecies = useTranslations('Species')
  const tStatus = useTranslations('PetStatus')
  const tDistrict = useTranslations('Districts')
  const tPet = useTranslations('Pet')
  const format = useFormatter()

  return {
    species: (species: string) => (isBuiltInSpecies(species) ? tSpecies(species) : species),
    status: (status: PetStatus) => tStatus(status),
    district: (district: District) => tDistrict(district),
    age: (ageMonths: number | null) => {
      if (ageMonths === null) return tPet('ageUnknown')
      if (ageMonths < MONTHS_IN_YEAR) return tPet('ageMonths', { count: ageMonths })
      return tPet('ageYears', { count: Math.floor(ageMonths / MONTHS_IN_YEAR) })
    },
    dateLine: (status: PetStatus, isoDate: string) =>
      tPet(DATE_KEYS[status], {
        date: format.dateTime(new Date(isoDate), { dateStyle: 'medium' }),
      }),
  }
}
