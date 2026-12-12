import { routing } from '@/i18n/routing'
import { BRAND_COLOR } from '@/shared/config/brand'
import { QueryProvider } from '@/shared/providers/QueryProvider'
import type { Metadata, Viewport } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Inter } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import '../globals.css'

const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

interface LocaleParams {
  params: Promise<{ locale: string }>
}

interface LocaleLayoutProps extends LocaleParams {
  children: ReactNode
}

export const viewport: Viewport = {
  themeColor: BRAND_COLOR,
}

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }))

export const generateMetadata = async ({ params }: LocaleParams): Promise<Metadata> => {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata' })

  return {
    title: t('title'),
    description: t('description'),
    icons: { icon: '/favicon.ico' },
  }
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)

  return (
    <html lang={locale} className={inter.variable}>
      <body>
        <NextIntlClientProvider>
          <QueryProvider>{children}</QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
