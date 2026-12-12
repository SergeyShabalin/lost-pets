import { renderBrandIcon } from '@/shared/brand/renderBrandIcon'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
    return renderBrandIcon(size.width, true)
}
