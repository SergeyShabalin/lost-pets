import { type RefObject, useEffect, useState } from 'react'

export interface ElementMetrics {
  width: number
  /** Расстояние от верха документа до верха элемента. */
  offsetTop: number
}

/** Ширина и позиция элемента. width = 0 означает, что замера ещё не было. */
export const useElementMetrics = (ref: RefObject<HTMLElement | null>): ElementMetrics => {
  const [metrics, setMetrics] = useState<ElementMetrics>({ width: 0, offsetTop: 0 })

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const measure = () => {
      const next = {
        width: element.clientWidth,
        offsetTop: Math.round(element.getBoundingClientRect().top + window.scrollY),
      }
      setMetrics((prev) =>
        prev.width === next.width && prev.offsetTop === next.offsetTop ? prev : next
      )
    }

    const observer = new ResizeObserver(measure)
    observer.observe(element)
    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [ref])

  return metrics
}
