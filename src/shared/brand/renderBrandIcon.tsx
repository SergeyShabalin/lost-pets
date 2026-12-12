import { ImageResponse } from 'next/og'
import { BRAND_COLOR } from '@/shared/config/brand'
import { PawIcon } from '@/shared/ui/PawIcon/PawIcon'

const GLYPH_RATIO = 0.62
const CORNER_RATIO = 0.22

export const renderBrandIcon = (size: number, rounded: boolean) =>
    new ImageResponse(
        (
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%',
                    background: BRAND_COLOR,
                    borderRadius: rounded ? size * CORNER_RATIO : 0,
                }}
            >
                <PawIcon size={Math.round(size * GLYPH_RATIO)} color="#ffffff" />
            </div>
        ),
        { width: size, height: size }
    )
