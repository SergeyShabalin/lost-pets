import styles from './PetGridSkeleton.module.css'

export const PetCardSkeleton = () => (
  <div className={styles.card} aria-hidden="true">
    <div className={`${styles.media} ${styles.shimmer}`} />
    <div className={styles.body}>
      <div className={`${styles.line} ${styles.lineMedium} ${styles.shimmer}`} />
      <div className={`${styles.line} ${styles.lineShort} ${styles.shimmer}`} />
      <div className={`${styles.line} ${styles.shimmer}`} />
      <div className={`${styles.line} ${styles.shimmer}`} />
    </div>
  </div>
)
