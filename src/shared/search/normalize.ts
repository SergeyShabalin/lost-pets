const LATIN_DIACRITICS = /([a-z])\p{M}+/gu

/** Нижний регистр, ё→е, без диакритики у латиницы (č→c, š→s, ž→z), đ→dj. */
export const normalize = (value: string): string =>
  value
    .toLowerCase()
    .replace(/ё/g, 'е')
    .normalize('NFD')
    .replace(LATIN_DIACRITICS, '$1')
    .replace(/đ/g, 'dj')
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim()

export const tokenize = (value: string): Array<string> =>
  value.split(/[\s\-_/.,()]+/).filter(Boolean)
