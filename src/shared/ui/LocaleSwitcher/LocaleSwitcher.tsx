'use client'

import { usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import styles from './LocaleSwitcher.module.css'

export const LocaleSwitcher = () => {
  const active = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  return (
    <nav className={styles.switcher}>
      {routing.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-current={locale === active}
          className={styles.button}
          // фильтры из URL сохраняются при смене языка
          onClick={() => router.replace(`${pathname}${window.location.search}`, { locale })}
        >
          {locale.toUpperCase()}
        </button>
      ))}
    </nav>
  )
}
