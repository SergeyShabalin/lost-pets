const WIDTH = 800
const HEIGHT = 600

/** Мягкий градиент с полупрозрачными кругами, 4:3. Разные variant дают разные цвета и композицию. */
export const buildPlaceholderSvg = (variant: number): string => {
  const hue = (variant * 47) % 360
  const accentHue = (hue + 40) % 360

  const blobs = [0, 1, 2].map((i) => {
    const cx = 120 + ((variant * 173 + i * 291) % 560)
    const cy = 100 + ((variant * 89 + i * 197) % 400)
    const r = 90 + ((variant * 37 + i * 61) % 110)
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" fill-opacity="0.22"/>`
  })

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="xMidYMid slice">`,
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">',
    `<stop offset="0" stop-color="hsl(${hue}, 75%, 88%)"/>`,
    `<stop offset="1" stop-color="hsl(${accentHue}, 70%, 70%)"/>`,
    '</linearGradient></defs>',
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#g)"/>`,
    ...blobs,
    '</svg>',
  ].join('')
}
