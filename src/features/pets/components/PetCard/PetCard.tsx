import { PhotoCarousel } from '@/shared/ui/PhotoCarousel/PhotoCarousel'
import { PinIcon } from '@/shared/ui/PinIcon/PinIcon'
import type { Pet } from '../../domain/types'
import { usePetLabels } from '../../hooks/usePetLabels'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './PetCard.module.css'

interface PetCardProps {
  pet: Pet
}

export const PetCard = ({ pet }: PetCardProps) => {
  const labels = usePetLabels()
  const species = labels.species(pet.species)

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <PhotoCarousel photos={pet.photos} alt={`${pet.name}, ${species}`} />
        <div className={styles.badge}>
          <StatusBadge status={pet.status} label={labels.status(pet.status)} />
        </div>
      </div>

      <div className={styles.body}>
        <header className={styles.header}>
          <h3 className={styles.name}>{pet.name}</h3>
          <span className={styles.species}>{species}</span>
        </header>

        <p className={styles.meta}>
          {pet.color} · {labels.age(pet.ageMonths)}
        </p>

        <p className={styles.district}>
          <PinIcon />
          {labels.district(pet.district)}
        </p>

        <p className={styles.description}>{pet.description}</p>

        <time className={styles.date} dateTime={pet.lostAt}>
          {labels.dateLine(pet.status, pet.lostAt)}
        </time>
      </div>
    </article>
  )
}
