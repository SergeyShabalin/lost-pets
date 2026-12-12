'use client'

import { useElementMetrics } from '@/shared/hooks/useElementMetrics'
import { useWindowVirtualizer } from '@tanstack/react-virtual'
import { useEffect, useRef } from 'react'
import type { Pet } from '../../domain/types'
import { GRID_LAYOUT, getColumnCount } from '../../utils/gridLayout'
import { PetCard } from '../PetCard/PetCard'
import { PetGridSkeleton } from '../PetGridSkeleton/PetGridSkeleton'
import styles from './PetGrid.module.css'

interface PetGridProps {
  pets: ReadonlyArray<Pet>
  hasNextPage: boolean
  isFetchingNextPage: boolean
  onLoadMore: () => void
}

const ESTIMATED_ROW_HEIGHT = 440
const OVERSCAN_ROWS = 3
/** За сколько строк до конца списка начинать подгрузку. */
const LOAD_MORE_THRESHOLD_ROWS = 3

export const PetGrid = ({ pets, hasNextPage, isFetchingNextPage, onLoadMore }: PetGridProps) => {
  // useWindowVirtualizer несовместим с мемоизацией React Compiler
  'use no memo'

  const listRef = useRef<HTMLDivElement>(null)
  const { width, offsetTop } = useElementMetrics(listRef)

  const isMeasured = width > 0
  const columns = getColumnCount(width)
  const rowCount = isMeasured ? Math.ceil(pets.length / columns) : 0

  // eslint-disable-next-line react-hooks/incompatible-library
  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    overscan: OVERSCAN_ROWS,
    scrollMargin: offsetTop,
  })

  const virtualRows = virtualizer.getVirtualItems()
  const lastRowIndex = virtualRows.at(-1)?.index ?? -1

  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage && lastRowIndex >= rowCount - LOAD_MORE_THRESHOLD_ROWS) {
      onLoadMore()
    }
  }, [hasNextPage, isFetchingNextPage, lastRowIndex, rowCount, onLoadMore])

  return (
    <>
      <div ref={listRef} className={styles.list}>
        {!isMeasured && <PetGridSkeleton />}

        <div className={styles.canvas} style={{ height: virtualizer.getTotalSize() }}>
          {virtualRows.map((row) => (
            <div
              key={row.key}
              ref={virtualizer.measureElement}
              data-index={row.index}
              className={styles.row}
              style={{
                gap: GRID_LAYOUT.gap,
                paddingBottom: GRID_LAYOUT.gap,
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                transform: `translateY(${row.start - offsetTop}px)`,
              }}
            >
              {pets.slice(row.index * columns, (row.index + 1) * columns).map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {isFetchingNextPage && isMeasured && <PetGridSkeleton count={columns} columns={columns} />}
    </>
  )
}
