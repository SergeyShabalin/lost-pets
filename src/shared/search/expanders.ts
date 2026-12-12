import type { QueryExpander } from './types'

const EN = "`qwertyuiop[]asdfghjkl;'zxcvbnm,./"
const RU = 'ёйцукенгшщзхъфывапролджэячсмитьбю.'

const buildMap = (from: string, to: string) =>
  new Map([...from].map((char, i) => [char, to[i]] as const))

const enToRu = buildMap(EN, RU)
const ruToEn = buildMap(RU, EN)

const SR_CYRILLIC = 'абвгдђежзијклљмнњопрстћуфхцчџш'
const SR_LATIN = [
  'a', 'b', 'v', 'g', 'd', 'dj', 'e', 'z', 'z', 'i',
  'j', 'k', 'l', 'lj', 'm', 'n', 'nj', 'o', 'p', 'r',
  's', 't', 'c', 'u', 'f', 'h', 'c', 'c', 'dz', 's',
] // prettier-ignore

/** Буквы русской кириллицы, которых нет в сербской. */
const RU_EXTRA: ReadonlyArray<readonly [string, string]> = [
  ['ы', 'y'],
  ['э', 'e'],
  ['ю', 'ju'],
  ['я', 'ja'],
  ['щ', 'sc'],
  ['й', 'j'],
  ['ь', ''],
  ['ъ', ''],
]

const cyrillicToLatin = new Map<string, string>([
  ...[...SR_CYRILLIC].map((char, i) => [char, SR_LATIN[i]] as const),
  ...RU_EXTRA,
])

const convert = (text: string, map: Map<string, string>) =>
  [...text].map((char) => map.get(char) ?? char).join('')

export const identityExpander: QueryExpander = {
  expand: (query) => [query],
}

/** «ghbdtn» → «привет», «руддщ» → «hello». */
export const layoutExpander: QueryExpander = {
  expand(query) {
    const lower = query.toLowerCase() // до normalize, чтобы не потерять «ё» (клавиша `)
    return [convert(lower, enToRu), convert(lower, ruToEn)]
  },
}

/** «жућа» → «zuca», «Макс» → «maks». Вместе с normalize находит «Žuća» и «Maks». */
export const cyrillicToLatinExpander: QueryExpander = {
  expand: (query) => [convert(query.toLowerCase(), cyrillicToLatin)],
}
