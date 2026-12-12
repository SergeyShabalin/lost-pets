import { useTranslations } from 'next-intl'
import { GRID_LAYOUT } from '../../utils/gridLayout'
import { PetCardSkeleton } from './PetCardSkeleton'
import styles from './PetGridSkeleton.module.css'

interface PetGridSkeletonProps {
  count?: number
  /** Точное число колонок. Без него колонки подбираются по ширине. */
  columns?: number
}

const DEFAULT_COUNT = 8

export const PetGridSkeleton = ({ count = DEFAULT_COUNT, columns }: PetGridSkeletonProps) => {
  const t = useTranslations('PetsFeed')

  return (
    <div
      className={styles.grid}
      role="status"
      aria-busy="true"
      aria-label={t('loading')}
      style={{
        gap: GRID_LAYOUT.gap,
        gridTemplateColumns: columns
          ? `repeat(${columns}, minmax(0, 1fr))`
          : `repeat(auto-fill, minmax(${GRID_LAYOUT.minItemWidth}px, 1fr))`,
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <PetCardSkeleton key={i} />
      ))}
    </div>
  )
}
