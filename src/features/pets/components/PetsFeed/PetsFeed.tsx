'use client'

import { useLocale, useTranslations } from 'next-intl'
import { DEFAULT_PAGE_LIMIT } from '../../domain/constants'
import { usePetsFeed } from '../../hooks/usePetsFeed'
import { usePetsUrlState } from '../../hooks/usePetsUrlState'
import type { PetsFeedQuery } from '../../services/petsApi'
import { PetGrid } from '../PetGrid/PetGrid'
import { PetGridSkeleton } from '../PetGridSkeleton/PetGridSkeleton'
import { PetsFilters } from '../PetsFilters/PetsFilters'
import { StatePanel } from '../StatePanel/StatePanel'

export const PetsFeed = () => {
  const t = useTranslations('PetsFeed')
  const locale = useLocale()
  const { state, update } = usePetsUrlState()

  const query: PetsFeedQuery = { ...state, limit: DEFAULT_PAGE_LIMIT, locale }
  const feed = usePetsFeed(query)
  const pets = feed.data?.pages.flatMap((page) => page.items) ?? []

  const renderContent = () => {
    if (feed.isPending) return <PetGridSkeleton />

    if (feed.isError && pets.length === 0) {
      return (
        <StatePanel
          title={t('errorTitle')}
          description={t('errorDescription')}
          actionLabel={t('retry')}
          onAction={() => void feed.refetch()}
        />
      )
    }

    if (pets.length === 0) {
      return <StatePanel title={t('emptyTitle')} description={t('emptyDescription')} />
    }

    return (
      <PetGrid
        pets={pets}
        hasNextPage={feed.hasNextPage && !feed.isError}
        isFetchingNextPage={feed.isFetchingNextPage}
        onLoadMore={feed.fetchNextPage}
      />
    )
  }

  return (
    <>
      <PetsFilters state={state} onChange={update} />
      {renderContent()}
    </>
  )
}
