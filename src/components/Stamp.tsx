import stampLarge from '../assets/stamp-720.webp'
import stampSmall from '../assets/stamp-96.png'
import stampMedium from '../assets/stamp-160.png'

const SOURCES = {
  sm: { src: stampSmall, px: 96 },
  md: { src: stampMedium, px: 160 },
  lg: { src: stampLarge, px: 720 },
} as const

/**
 * The TTW seal. Its inner disc is transparent in the source PNG, so the wrapper paints it with
 * --stamp-fill: invisible on light paper, cream on dark backgrounds so the wine strokes stay legible.
 */
export function Stamp({
  size = 'sm',
  alt = '',
  className = '',
  eager = false,
}: {
  size?: keyof typeof SOURCES
  alt?: string
  className?: string
  eager?: boolean
}) {
  const { src, px } = SOURCES[size]
  return (
    <span className={`stamp stamp--${size} ${className}`.trim()}>
      <img
        src={src}
        width={px}
        height={px}
        alt={alt}
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        {...(eager ? { fetchPriority: 'high' as const } : {})}
      />
    </span>
  )
}
