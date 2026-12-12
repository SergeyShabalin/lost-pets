import type { PetStatus } from '../../domain/constants'
import styles from './StatusBadge.module.css'

interface StatusBadgeProps {
  status: PetStatus
  label: string
}

const STATUS_CLASS: Record<PetStatus, string> = {
  lost: styles.lost,
  found: styles.found,
  seeking_owner: styles.seekingOwner,
}

export const StatusBadge = ({ status, label }: StatusBadgeProps) => (
  <span className={`${styles.badge} ${STATUS_CLASS[status]}`}>{label}</span>
)
