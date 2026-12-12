interface PawIconProps {
    size?: number
    color?: string
    className?: string
}

export const PawIcon = ({ size = 24, color = 'currentColor', className }: PawIconProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill={color}
        className={className}
        aria-hidden="true"
    >
        <circle cx="13" cy="29" r="6" />
        <circle cx="25" cy="17" r="6.5" />
        <circle cx="39" cy="17" r="6.5" />
        <circle cx="51" cy="29" r="6" />
        <path d="M32 30c-9 0-16 8-16 15 0 6 5 9 10 9 3 0 4-1 6-1s3 1 6 1c5 0 10-3 10-9 0-7-7-15-16-15z" />
    </svg>
)
