import type { PetStatus } from '../../domain/constants'

export const PET_NAMES = [
  'Luna', 'Max', 'Bella', 'Charlie', 'Milo', 'Nala', 'Simba', 'Rex', 'Mia', 'Leo',
  'Coco', 'Rocky', 'Daisy', 'Oscar', 'Lola', 'Bruno', 'Zara', 'Toby', 'Maca', 'Mica',
  'Žuća', 'Šarko', 'Ćira', 'Đuka', 'Cica', 'Maza', 'Lisa', 'Garo', 'Tara', 'Reks',
] as const // prettier-ignore

/** Нестандартные виды: показываются как введены. */
export const CUSTOM_SPECIES = ['Rabbit', 'Parrot', 'Hamster', 'Ferret'] as const

interface LocaleTexts {
  colors: ReadonlyArray<string>
  features: ReadonlyArray<string>
  circumstances: Record<PetStatus, ReadonlyArray<string>>
}

/**
 * Длины массивов одинаковы во всех языках: тогда один и тот же питомец
 * получает один и тот же вариант текста в каждой локали.
 */
const LOCALE_TEXTS = {
  en: {
    colors: ['Black', 'White', 'Ginger', 'Gray', 'Brown', 'Tricolor', 'Black and white', 'Spotted'],
    features: [
      'Wearing a red collar.',
      'Has white paws.',
      'Friendly with people.',
      'Shy around strangers.',
      'Has a small scar on the ear.',
      'Microchipped.',
      'Limps slightly on a back leg.',
      'Wearing a blue harness.',
    ],
    circumstances: {
      lost: [
        'Last seen near the park.',
        'Went missing after a walk.',
        'Please get in touch if you have seen it.',
      ],
      found: ['Found near the market.', 'Found by the river.', 'Spotted at a bus stop.'],
      seeking_owner: [
        'Staying with a volunteer.',
        'Looking for its owner.',
        'Waiting at a temporary shelter.',
      ],
    },
  },
  ru: {
    colors: [
      'Чёрный',
      'Белый',
      'Рыжий',
      'Серый',
      'Коричневый',
      'Трёхцветный',
      'Чёрно-белый',
      'Пятнистый',
    ],
    features: [
      'В красном ошейнике.',
      'Белые лапки.',
      'Хорошо идёт на контакт.',
      'Побаивается незнакомых.',
      'Небольшой шрам на ухе.',
      'Есть чип.',
      'Слегка прихрамывает на заднюю лапу.',
      'В синей шлейке.',
    ],
    circumstances: {
      lost: [
        'Последний раз видели возле парка.',
        'Пропажа обнаружена после прогулки.',
        'Просим откликнуться, если видели.',
      ],
      found: ['Нашли возле рынка.', 'Нашли у реки.', 'Замечено на автобусной остановке.'],
      seeking_owner: ['Находится у волонтёра.', 'Ищет хозяина.', 'Ждёт во временном приюте.'],
    },
  },
  sr: {
    colors: ['Crna', 'Bela', 'Riđa', 'Siva', 'Smeđa', 'Trobojna', 'Crno-bela', 'Šarena'],
    features: [
      'Ima crvenu ogrlicu.',
      'Ima bele šape.',
      'Dobro prilazi ljudima.',
      'Plaši se stranaca.',
      'Ima mali ožiljak na uvetu.',
      'Ima čip.',
      'Blago šepa na zadnju šapu.',
      'Ima plavu ogrlicu.',
    ],
    circumstances: {
      lost: [
        'Poslednji put viđeno kod parka.',
        'Nestanak je primećen posle šetnje.',
        'Molimo javite se ako imate informacije.',
      ],
      found: ['Pronađeno kod pijace.', 'Pronađeno pored reke.', 'Viđeno na autobuskoj stanici.'],
      seeking_owner: [
        'Trenutno je kod volontera.',
        'Traži vlasnika.',
        'Čeka u privremenom skloništu.',
      ],
    },
  },
} as const satisfies Record<string, LocaleTexts>

export const getLocaleTexts = (locale: string): LocaleTexts =>
  locale in LOCALE_TEXTS ? LOCALE_TEXTS[locale as keyof typeof LOCALE_TEXTS] : LOCALE_TEXTS.en
