import styles from './StatePanel.module.css'

interface StatePanelProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export const StatePanel = ({ title, description, actionLabel, onAction }: StatePanelProps) => (
  <div className={styles.panel}>
    <h2 className={styles.title}>{title}</h2>
    <p className={styles.description}>{description}</p>
    {actionLabel && onAction && (
      <button type="button" className={styles.action} onClick={onAction}>
        {actionLabel}
      </button>
    )}
  </div>
)
