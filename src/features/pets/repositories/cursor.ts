/** Курсор непрозрачный: клиент не должен его разбирать, формат можно менять (например, на keyset для БД). */
export const encodeCursor = (offset: number): string =>
  Buffer.from(JSON.stringify({ offset })).toString('base64url')

export const decodeCursor = (cursor: string | undefined): number => {
  if (!cursor) return 0

  try {
    const parsed: unknown = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8'))
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'offset' in parsed &&
      typeof parsed.offset === 'number' &&
      Number.isInteger(parsed.offset) &&
      parsed.offset >= 0
    ) {
      return parsed.offset
    }
  } catch {
    return 0
  }

  return 0
}
