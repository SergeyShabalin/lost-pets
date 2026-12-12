'use client'

import { Dropdown } from '@/shared/ui/Dropdown/Dropdown'
import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useCallback } from 'react'
import {
  BELGRADE_DISTRICTS,
  type District,
  PET_STATUSES,
  SORT_ORDERS,
} from '../../domain/constants'
import { petsKeys } from '../../hooks/petsKeys'
import { usePetLabels } from '../../hooks/usePetLabels'
import { type PetsUrlState } from '../../hooks/usePetsUrlState'
import { petsApi } from '../../services/petsApi'
import styles from './PetsFilters.module.css'
import { SearchInput } from './SearchInput'

interface PetsFiltersProps {
  state: PetsUrlState
  onChange: (patch: PetsUrlState) => void
}

export const PetsFilters = ({ state, onChange }: PetsFiltersProps) => {
  const t = useTranslations('Filters')
  const tSort = useTranslations('SortOrder')
  const labels = usePetLabels()
  const species = useQuery({
    queryKey: petsKeys.species(),
    queryFn: ({ signal }) => petsApi.getSpecies(signal),
  })

  const onSearch = useCallback((q: string) => onChange({ q }), [onChange])
  const defaultSort = state.q ? { value: '', label: t('relevance') } : null
  const hasFilters = Boolean(
    state.q || state.species?.length || state.district?.length || state.status || state.sort
  )

  return (
    <div className={styles.filters}>
      <SearchInput value={state.q ?? ''} label={t('search')} onChange={onSearch} />
      <Dropdown
        multiple
        searchable
        label={t('species')}
        options={(species.data ?? []).map((value) => ({ value, label: labels.species(value) }))}
        selected={state.species ?? []}
        onChange={(values) => onChange({ species: values })}
      />
      <Dropdown
        multiple
        searchable
        label={t('district')}
        options={BELGRADE_DISTRICTS.map((value) => ({ value, label: labels.district(value) }))}
        selected={state.district ?? []}
        onChange={(values) => onChange({ district: values as Array<District> })}
      />
      <Dropdown
        label={t('status')}
        options={[
          { value: '', label: t('anyStatus') },
          ...PET_STATUSES.map((value) => ({ value, label: labels.status(value) })),
        ]}
        selected={state.status ? [state.status] : []}
        onChange={([value]) => onChange({ status: PET_STATUSES.find((s) => s === value) })}
      />
      <Dropdown
        label={t('sort')}
        options={
          defaultSort
            ? [defaultSort, ...SORT_ORDERS.map((value) => ({ value, label: tSort(value) }))]
            : SORT_ORDERS.map((value) => ({ value, label: tSort(value) }))
        }
        selected={[state.sort ?? (state.q ? '' : 'new')]}
        onChange={([value]) => onChange({ sort: SORT_ORDERS.find((s) => s === value) })}
      />
      {hasFilters && (
        <button
          type="button"
          className={styles.reset}
          onClick={() =>
            onChange({ q: '', species: [], district: [], status: undefined, sort: undefined })
          }
        >
          {t('reset')}
        </button>
      )}
    </div>
  )
}
