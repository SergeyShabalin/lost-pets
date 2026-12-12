export const GRID_LAYOUT = {
  minItemWidth: 260,
  gap: 20,
  maxColumns: 4,
} as const

export const getColumnCount = (containerWidth: number): number => {
  const { minItemWidth, gap, maxColumns } = GRID_LAYOUT
  const fit = Math.floor((containerWidth + gap) / (minItemWidth + gap))
  return Math.min(maxColumns, Math.max(1, fit))
}
