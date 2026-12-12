import { useRef, useState } from 'react'

/** Состояние карусели на scroll-snap: индекс слайда, прокрутка и «пробуждение» скрытых фото. */
export const useCarousel = (slideCount: number) => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [activated, setActivated] = useState(false)

  const onScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  const goTo = (target: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.min(Math.max(target, 0), slideCount - 1)
    track.scrollTo({ left: clamped * track.clientWidth, behavior: 'smooth' })
  }

  /** Остальные фото начинают грузиться при первом взаимодействии с карточкой. */
  const activate = () => setActivated(true)

  return { trackRef, index, activated, activate, goTo, onScroll }
}
