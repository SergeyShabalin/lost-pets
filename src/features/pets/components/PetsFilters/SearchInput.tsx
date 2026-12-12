'use client'

import { useEffect, useState } from 'react'
import styles from './PetsFilters.module.css'

const DEBOUNCE_MS = 300

interface SearchInputProps {
  value: string
  label: string
  onChange: (value: string) => void
}

export const SearchInput = ({ value, label, onChange }: SearchInputProps) => {
  const [text, setText] = useState(value)
  const [previous, setPrevious] = useState(value)

  // внешнее изменение (сброс фильтров) переносим в поле
  if (value !== previous) {
    setPrevious(value)
    if (value !== text.trim()) setText(value)
  }

  useEffect(() => {
    if (text.trim() === value) return
    const timer = setTimeout(() => onChange(text.trim()), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [text, value, onChange])

  return (
    <input
      type="search"
      className={styles.search}
      aria-label={label}
      placeholder={label}
      maxLength={100}
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  )
}
