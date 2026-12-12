export type Random = () => number

/** Детерминированный генератор (mulberry32): один seed всегда даёт одну последовательность. */
export const createRandom = (seed: number): Random => {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const pick = <T>(random: Random, items: ReadonlyArray<T>): T =>
  items[Math.floor(random() * items.length)]

export const pickWeighted = <T>(
  random: Random,
  entries: ReadonlyArray<readonly [T, number]>
): T => {
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0)
  let point = random() * total

  for (const [value, weight] of entries) {
    point -= weight
    if (point < 0) return value
  }

  return entries[entries.length - 1][0]
}
