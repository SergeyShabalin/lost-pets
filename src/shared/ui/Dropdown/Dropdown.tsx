'use client'

import { defaultSearcher } from '@/shared/search/createSearcher'
import { useTranslations } from 'next-intl'
import { type KeyboardEvent, useId, useRef, useState } from 'react'
import styles from './Dropdown.module.css'

export interface DropdownOption {
  value: string
  label: string
}

interface DropdownProps {
  label: string
  options: ReadonlyArray<DropdownOption>
  selected: ReadonlyArray<string>
  onChange: (selected: Array<string>) => void
  multiple?: boolean
  searchable?: boolean
}

const FIELDS = [{ getText: (option: DropdownOption) => option.label, weight: 1 }]

export const Dropdown = (props: DropdownProps) => {
  const { label, options, selected, onChange, multiple, searchable } = props
  const t = useTranslations('Dropdown')
  const id = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [isOpen, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const visible = defaultSearcher.search(options, query, FIELDS)

  const open = () => {
    setQuery('')
    setActive(0)
    setOpen(true)
  }

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const select = (value: string) => {
    if (!multiple) {
      onChange([value])
      close()
      return
    }
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value])
  }

  const move = (index: number) => {
    const next = Math.max(0, Math.min(index, visible.length - 1))
    setActive(next)
    document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: 'nearest' })
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const actions: Record<string, () => void> = {
      ArrowDown: () => move(active + 1),
      ArrowUp: () => move(active - 1),
      Enter: () => visible[active] && select(visible[active].value),
      Escape: close,
    }
    const action = actions[event.key]
    if (!action) return
    event.preventDefault()
    action()
  }

  const chosen = options.filter((o) => selected.includes(o.value))
  const summary = chosen.length > 1 ? `${label}: ${chosen.length}` : (chosen[0]?.label ?? label)

  return (
    <div
      className={styles.root}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`${label}: ${summary}`}
        onMouseDown={(e) => isOpen && e.preventDefault()}
        onClick={() => (isOpen ? close() : open())}
      >
        <span className={styles.summary}>{summary}</span>
        <span aria-hidden>▾</span>
      </button>

      {isOpen && (
        <div className={styles.menu}>
          <input
            autoFocus
            role="combobox"
            aria-expanded
            aria-controls={id}
            aria-activedescendant={visible[active] ? `${id}-${active}` : undefined}
            aria-label={label}
            className={searchable ? styles.search : styles.hidden}
            readOnly={!searchable}
            placeholder={t('searchPlaceholder')}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
          />
          <ul
            id={id}
            role="listbox"
            aria-multiselectable={multiple}
            className={styles.list}
            onMouseDown={(e) => e.preventDefault()}
          >
            {visible.map((option, index) => (
              <li
                key={option.value}
                id={`${id}-${index}`}
                role="option"
                aria-selected={selected.includes(option.value)}
                className={index === active ? styles.active : styles.option}
                onMouseMove={() => setActive(index)}
                onClick={() => select(option.value)}
              >
                {option.label}
                {selected.includes(option.value) && <span aria-hidden>✓</span>}
              </li>
            ))}
          </ul>
          {visible.length === 0 && <p className={styles.empty}>{t('noResults')}</p>}
        </div>
      )}
    </div>
  )
}
