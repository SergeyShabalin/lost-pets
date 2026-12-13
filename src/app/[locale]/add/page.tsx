'use client'

import { BELGRADE_DISTRICTS, PET_STATUSES } from '@/features/pets/domain/constants'
import { uploadPhoto } from '@/features/pets/services/uploadPhoto'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { type FormEvent, useState } from 'react'
import styles from './page.module.css'

export default function AddPetPage() {
  const t = useTranslations('AddPet')
  const tStatus = useTranslations('PetStatus')
  const tDistrict = useTranslations('Districts')
  const tSpecies = useTranslations('Species')
  const [species, setSpecies] = useState('cat')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const files = data.getAll('photos') as Array<File>
    if (files.length > 5) return setState('error')
    setState('sending')

    try {
      const photos = await Promise.all(files.map(uploadPhoto))
      const response = await fetch('/api/pets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          species: species === 'other' ? data.get('otherSpecies') : species,
          photos,
        }),
      })
      setState(response.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <main className={styles.form}>
        <p>{t('done')}</p>
        <Link href="/">{t('back')}</Link>
      </main>
    )
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <Link href="/">{t('back')}</Link>
      <h1>{t('title')}</h1>
      <label>
        {t('status')}
        <select name="status">
          {PET_STATUSES.map((v) => (
            <option key={v} value={v}>
              {tStatus(v)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('species')}
        <select value={species} onChange={(e) => setSpecies(e.target.value)}>
          <option value="cat">{tSpecies('cat')}</option>
          <option value="dog">{tSpecies('dog')}</option>
          <option value="other">{t('other')}</option>
        </select>
      </label>
      {species === 'other' && (
        <label>
          {t('otherSpecies')}
          <input name="otherSpecies" required maxLength={40} />
        </label>
      )}
      <label>
        {t('name')}
        <input name="name" maxLength={40} />
      </label>
      <label>
        {t('color')}
        <input name="color" required maxLength={40} />
      </label>
      <label>
        {t('age')}
        <input name="ageYears" type="number" min="0" max="40" step="0.5" />
      </label>
      <label>
        {t('district')}
        <select name="district" defaultValue="obrenovac">
          {BELGRADE_DISTRICTS.map((v) => (
            <option key={v} value={v}>
              {tDistrict(v)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t('date')}
        <input name="date" type="date" required />
      </label>
      <label>
        {t('description')}
        <textarea name="description" required maxLength={1000} rows={4} />
      </label>
      <label>
        {t('photos')}
        <input name="photos" type="file" accept="image/*" multiple required />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" hidden />
      {state === 'error' && <p role="alert">{t('error')}</p>}
      <button disabled={state === 'sending'}>{t(state === 'sending' ? 'sending' : 'send')}</button>
    </form>
  )
}
