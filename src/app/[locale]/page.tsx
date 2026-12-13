import { PetGridSkeleton } from '@/features/pets/components/PetGridSkeleton/PetGridSkeleton'
import { PetsFeed } from '@/features/pets/components/PetsFeed/PetsFeed'
import { LocaleSwitcher } from '@/shared/ui/LocaleSwitcher/LocaleSwitcher'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Suspense } from 'react'
import { Link } from '@/i18n/navigation'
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
      <LocaleSwitcher />
      <h1 className={styles.title}>{t('title')}</h1>
      <p className={styles.subtitle}>{t('subtitle')}</p>
      <Link href="/add">+ {t('add')}</Link>
      <Link href="/find">{t('find')}</Link>
      <Suspense fallback={<PetGridSkeleton />}>
        <PetsFeed />
      </Suspense>
    </main>
  )
}
