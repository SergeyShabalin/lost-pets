'use client'

import { BELGRADE_DISTRICTS, PET_STATUSES } from '@/features/pets/domain/constants'
import { uploadPhoto } from '@/features/pets/services/uploadPhoto'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react'
import styles from './page.module.css'

type FormState = 'idle' | 'sending' | 'done' | 'error'

export default function AddPetPage() {
  const t = useTranslations('AddPet')
  const tStatus = useTranslations('PetStatus')
  const tDistrict = useTranslations('Districts')
  const tSpecies = useTranslations('Species')

  const [species, setSpecies] = useState('cat')
  const [state, setState] = useState<FormState>('idle')
  const [photos, setPhotos] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])

  useEffect(() => {
    const urls = photos.map((file) => URL.createObjectURL(file))

    setPreviews(urls)

    return () => {
      urls.forEach(URL.revokeObjectURL)
    }
  }, [photos])

  const handlePhotosChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? [])

    setPhotos((current) => {
      const next = [...current, ...selectedFiles].slice(0, 5)
      return next
    })

    event.target.value = ''
    setState('idle')
  }

  const removePhoto = (index: number) => {
    setPhotos((current) => current.filter((_, i) => i !== index))
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    if (photos.length === 0 || photos.length > 5) {
      setState('error')
      return
    }

    setState('sending')

    try {
      const uploadedPhotos = await Promise.all(photos.map(uploadPhoto))

      const response = await fetch('/api/pets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          species: species === 'other' ? data.get('otherSpecies') : species,
          photos: uploadedPhotos,
        }),
      })

      if (!response.ok) {
        setState('error')
        return
      }

      setState('done')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <main className={styles.page}>
        <div className={styles.success}>
          <span className={styles.successIcon} aria-hidden="true">
            ✓
          </span>

          <div className={styles.successContent}>
            <span className={styles.eyebrow}>{t('eyebrow')}</span>
            <h1>{t('done')}</h1>
          </div>

          <Link href="/" className={styles.primaryButton}>
            {t('back')}
          </Link>
        </div>
      </main>
    )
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
      </header>

      <form className={styles.form} onSubmit={submit}>
        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionNumber}>01</span>
            <h2 className={styles.sectionTitle}>{t('petInformation')}</h2>
          </div>

          <div className={styles.fields}>
            <label className={styles.field}>
              <span>{t('status')}</span>
              <select name="status" defaultValue={PET_STATUSES[0]}>
                {PET_STATUSES.map((value) => (
                  <option key={value} value={value}>
                    {tStatus(value)}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span>{t('species')}</span>
              <select value={species} onChange={(event) => setSpecies(event.target.value)}>
                <option value="cat">{tSpecies('cat')}</option>
                <option value="dog">{tSpecies('dog')}</option>
                <option value="other">{t('other')}</option>
              </select>
            </label>

            {species === 'other' && (
              <label className={styles.field}>
                <span>{t('otherSpecies')}</span>
                <input name="otherSpecies" required maxLength={40} />
              </label>
            )}

            <label className={styles.field}>
              <span>{t('name')}</span>
              <input name="name" maxLength={40} />
            </label>

            <div className={styles.fieldRow}>
              <label className={styles.field}>
                <span>{t('color')}</span>
                <input name="color" required maxLength={40} />
              </label>

              <label className={styles.field}>
                <span>{t('age')}</span>
                <input name="ageYears" type="number" min="0" max="40" step="0.5" />
              </label>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionNumber}>02</span>
            <h2 className={styles.sectionTitle}>{t('locationDetails')}</h2>
          </div>

          <div className={styles.fields}>
            <label className={styles.field}>
              <span>{t('district')}</span>
              <select name="district" defaultValue="obrenovac">
                {BELGRADE_DISTRICTS.map((value) => (
                  <option key={value} value={value}>
                    {tDistrict(value)}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.field}>
              <span>{t('date')}</span>
              <input name="date" type="date" required />
            </label>

            <label className={styles.field}>
              <span>{t('description')}</span>
              <textarea name="description" required maxLength={1000} rows={5} />
            </label>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionNumber}>03</span>
            <h2 className={styles.sectionTitle}>{t('uploadTitle')}</h2>
          </div>

          <p className={styles.uploadDescription}>{t('uploadDescription')}</p>

          <div className={styles.photoGrid}>
            {previews.map((preview, index) => (
              <div className={styles.photoPreview} key={preview}>
                <img src={preview} alt="" />
                <button
                  type="button"
                  className={styles.removePhoto}
                  onClick={() => removePhoto(index)}
                  aria-label={`Remove photo ${index + 1}`}
                >
                  ×
                </button>
              </div>
            ))}

            {photos.length < 5 && (
              <label className={styles.upload}>
                <span className={styles.uploadIcon} aria-hidden="true">
                  +
                </span>
                <span className={styles.uploadTitle}>{t('photos')}</span>
                <input type="file" accept="image/*" multiple onChange={handlePhotosChange} />
              </label>
            )}
          </div>
        </section>

        <input name="website" tabIndex={-1} autoComplete="off" hidden />

        {state === 'error' && (
          <p className={styles.error} role="alert">
            {t('error')}
          </p>
        )}

        <button className={styles.submit} type="submit" disabled={state === 'sending'}>
          {t(state === 'sending' ? 'sending' : 'send')}
          {state === 'sending' ? (
            <span className={styles.spinner} aria-hidden="true" />
          ) : (
            <span aria-hidden="true">→</span>
          )}
        </button>
      </form>
    </main>
  )
}
