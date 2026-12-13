'use client'

import { PetCard } from '@/features/pets/components/PetCard/PetCard'
import type { Pet } from '@/features/pets/domain/types'
import { compress } from '@/features/pets/services/uploadPhoto'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import styles from './page.module.css'

const toDataUrl = (blob: Blob) =>
  new Promise<string>((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.readAsDataURL(blob)
  })

export default function FindPetPage() {
  const t = useTranslations('FindPet')

  const tSpecies = useTranslations('Species')
  const tFilters = useTranslations('Filters')
  const [species, setSpecies] = useState('')

  const [pets, setPets] = useState<Array<Pet>>()
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle')

  const search = async (file: File) => {
    setState('loading')
    setPets(undefined)
    try {
      const image = await toDataUrl(await compress(file))
      const response = await fetch('/api/pets/search-photo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, species }),
      })
      if (!response.ok) throw new Error()
      setPets((await response.json()).items)
      setState('idle')
    } catch {
      setState('error')
    }
  }

  return (
    <main className={styles.main}>
      <Link href="/">{t('back')}</Link>
      <h1>{t('title')}</h1>
      <select
        aria-label={tFilters('species')}
        value={species}
        onChange={(e) => setSpecies(e.target.value)}
      >
        <option value="">{tFilters('species')}</option>
        <option value="cat">{tSpecies('cat')}</option>
        <option value="dog">{tSpecies('dog')}</option>
      </select>
      <input
        type="file"
        accept="image/*"
        aria-label={t('title')}
        disabled={state === 'loading'}
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) void search(file)
        }}
      />
      {state === 'loading' && <p>{t('loading')}</p>}
      {state === 'error' && <p role="alert">{t('error')}</p>}
      {pets?.length === 0 && <p>{t('empty')}</p>}
      <div className={styles.grid}>
        {pets?.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </main>
  )
}
