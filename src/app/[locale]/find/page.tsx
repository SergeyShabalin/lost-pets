'use client'

import { PetCard } from '@/features/pets/components/PetCard/PetCard'
import type { Pet } from '@/features/pets/domain/types'
import { compress } from '@/features/pets/services/uploadPhoto'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { type ChangeEvent, useEffect, useState } from 'react'
import styles from './page.module.css'

const toDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        reject(new Error('Could not read image'))
      }
    }

    reader.onerror = () => reject(new Error('Could not read image'))
    reader.readAsDataURL(blob)
  })

export default function FindPetPage() {
  const t = useTranslations('FindPet')
  const tSpecies = useTranslations('Species')
  const tFilters = useTranslations('Filters')

  const [species, setSpecies] = useState('')
  const [pets, setPets] = useState<Array<Pet>>()
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle')
  const [preview, setPreview] = useState<string>()

  useEffect(() => {
    if (!preview) return

    return () => URL.revokeObjectURL(preview)
  }, [preview])

  const search = async (file: File) => {
    setPreview(URL.createObjectURL(file))
    setState('loading')
    setPets(undefined)

    try {
      const image = await toDataUrl(await compress(file))

      const response = await fetch('/api/pets/search-photo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, species }),
      })

      if (!response.ok) throw new Error('Photo search failed')

      const result = await response.json()

      setPets(result.items)
      setState('idle')
    } catch {
      setState('error')
    }
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    event.target.value = ''

    if (file) {
      void search(file)
    }
  }

  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}>
        <span aria-hidden="true">←</span>
        {t('back')}
      </Link>

      <header className={styles.heading}>
        <span className={styles.eyebrow}>{t('eyebrow')}</span>
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
      </header>

      <section className={styles.searchPanel}>
        <div className={styles.searchPanelHeading}>
          <span className={styles.stepNumber}>01</span>
          <div>
            <h2>{t('uploadTitle')}</h2>
            <p>{t('uploadDescription')}</p>
          </div>
        </div>

        <label className={styles.field}>
          <span>{tFilters('species')}</span>
          <select
            value={species}
            onChange={(event) => setSpecies(event.target.value)}
            disabled={state === 'loading'}
          >
            <option value="">{tFilters('species')}</option>
            <option value="cat">{tSpecies('cat')}</option>
            <option value="dog">{tSpecies('dog')}</option>
          </select>
        </label>

        <div className={styles.uploadArea}>
          {preview ? (
            <div className={styles.preview}>
              <img src={preview} alt="" />

              {state === 'loading' && (
                <div className={styles.previewLoading}>
                  <span className={styles.spinner} aria-hidden="true" />
                  <span>{t('loading')}</span>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.uploadPlaceholder}>
              <span className={styles.uploadIcon} aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <path
                    d="M24 32V10m0 0-8 8m8-8 8 8M10 30v8a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2v-8"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <strong>{t('uploadTitle')}</strong>
              <span>{t('uploadDescription')}</span>
            </div>
          )}

          <label className={styles.uploadButton}>
            <span aria-hidden="true">＋</span>
            {preview ? t('changePhoto') : t('choosePhoto')}
            <input
              type="file"
              accept="image/*"
              aria-label={t('choosePhoto')}
              disabled={state === 'loading'}
              onChange={handleFileChange}
            />
          </label>
        </div>

        {state === 'error' && (
          <p className={styles.error} role="alert">
            <span aria-hidden="true">!</span>
            {t('error')}
          </p>
        )}
      </section>

      {pets !== undefined && (
        <section className={styles.results} aria-live="polite">
          <div className={styles.resultsHeading}>
            <div>
              <span className={styles.eyebrow}>{t('resultsEyebrow')}</span>
              <h2>{t('resultsTitle')}</h2>
            </div>
            <span className={styles.resultsCount}>{pets.length}</span>
          </div>

          {pets.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon} aria-hidden="true">
                🔎
              </span>
              <p>{t('empty')}</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {pets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  )
}
