import { PetGridSkeleton } from '@/features/pets/components/PetGridSkeleton/PetGridSkeleton'
import { PetsFeed } from '@/features/pets/components/PetsFeed/PetsFeed'
import { Link } from '@/i18n/navigation'
import { LocaleSwitcher } from '@/shared/ui/LocaleSwitcher/LocaleSwitcher'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Suspense } from 'react'
import styles from './page.module.css'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await getTranslations('Home')

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon} aria-hidden="true">
            🐾
          </span>
          <span>{t('brand')}</span>
        </Link>

        <LocaleSwitcher />
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>{t('eyebrow')}</span>

          <h1 className={styles.title}>{t('title')}</h1>

          <p className={styles.subtitle}>{t('subtitle')}</p>

          <div className={styles.actions}>
            <Link href="/add" className={styles.primaryAction}>
              <span aria-hidden="true">+</span>
              {t('add')}
            </Link>

            <Link href="/find" className={styles.secondaryAction}>
              {t('find')}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className={styles.heroDecoration} aria-hidden="true">
          <span className={styles.paw}>🐾</span>
        </div>
      </section>

      <section className={styles.feed}>
        <Suspense fallback={<PetGridSkeleton />}>
          <PetsFeed />
        </Suspense>
      </section>
    </main>
  )
}
