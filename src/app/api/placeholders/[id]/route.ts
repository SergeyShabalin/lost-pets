import { buildPlaceholderSvg } from '@/features/pets/placeholders/buildPlaceholderSvg'
import { PLACEHOLDER_COUNT } from '@/features/pets/placeholders/placeholderUrl'

export const dynamicParams = false

export const generateStaticParams = () =>
  Array.from({ length: PLACEHOLDER_COUNT }, (_, variant) => ({ id: String(variant) }))

export const GET = async (_request: Request, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const variant = Number.parseInt(id, 10)

  if (!Number.isInteger(variant) || variant < 0 || variant >= PLACEHOLDER_COUNT) {
    return new Response('Not found', { status: 404 })
  }

  return new Response(buildPlaceholderSvg(variant), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
