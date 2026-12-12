'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import styles from './PhotoCarousel.module.css'
import { useCarousel } from './useCarousel'

interface PhotoCarouselProps {
  photos: ReadonlyArray<string>
  alt: string
}

const IMAGE_SIZES = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'

const ChevronIcon = ({ className }: { className?: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
)

export const PhotoCarousel = ({ photos, alt }: PhotoCarouselProps) => {
  const t = useTranslations('PhotoCarousel')
  const { trackRef, index, activated, activate, goTo, onScroll } = useCarousel(photos.length)

  const hasMany = photos.length > 1
  const isFirst = index === 0
  const isLast = index === photos.length - 1

  return (
    <div
      className={styles.carousel}
      onPointerEnter={activate}
      onTouchStart={activate}
      onFocus={activate}
    >
      <div ref={trackRef} className={styles.track} onScroll={onScroll}>
        {photos.map((src, i) => (
          <div key={src} className={styles.slide}>
            {(i === 0 || activated) && (
              <Image
                src={src}
                alt={alt}
                fill
                sizes={IMAGE_SIZES}
                unoptimized
                draggable={false}
                loading={i === 0 ? 'lazy' : 'eager'}
                className={styles.image}
              />
            )}
          </div>
        ))}
      </div>

      {hasMany && (
        <>
          {!isFirst && (
            <button
              type="button"
              className={`${styles.arrow} ${styles.arrowPrev}`}
              aria-label={t('previous')}
              onClick={() => goTo(index - 1)}
            >
              <ChevronIcon className={styles.iconFlip} />
            </button>
          )}
          {!isLast && (
            <button
              type="button"
              className={`${styles.arrow} ${styles.arrowNext}`}
              aria-label={t('next')}
              onClick={() => goTo(index + 1)}
            >
              <ChevronIcon />
            </button>
          )}

          <div className={styles.dots}>
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                className={i === index ? `${styles.dot} ${styles.dotActive}` : styles.dot}
                aria-label={t('goTo', { number: i + 1, total: photos.length })}
                aria-current={i === index}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
