import Image from 'next/image'
import type { Media } from '@/payload-types'

const accents: Record<string, [string, string]> = {
  // Blue-and-white palette. (Option values are kept for compatibility; see accentField labels.)
  blue: ['#1561d6', '#7cc4ff'],
  violet: ['#3d4fd8', '#a9b8ff'],
  teal: ['#0c8fd6', '#9fe0ff'],
  amber: ['#2f8cf0', '#cfe6ff'],
  rose: ['#0b3f9e', '#6fa8ff'],
}

function hash(s: string) {
  let h = 0
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0
  return Math.abs(h)
}

/**
 * Shows the uploaded image, or, when there is none, a generated abstract "data" artwork
 * so the site never looks empty while content is being added.
 */
export default function Visual({
  image,
  accent = 'blue',
  seed,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority,
  className = '',
}: {
  image?: Media | number | null
  accent?: string | null
  seed: string
  sizes?: string
  priority?: boolean
  className?: string
}) {
  const media = typeof image === 'object' && image?.url ? image : null
  if (media) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          // Uploads served by this site come back as absolute URLs; make them relative for next/image.
          src={media.url!.replace(/^https?:\/\/[^/]+(?=\/api\/media\/)/, '')}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%` }}
        />
      </div>
    )
  }

  const [c1, c2] = accents[accent || 'blue'] ?? accents.blue
  const h = hash(seed)
  const bars = Array.from({ length: 14 }, (_, i) => 18 + ((h >> (i % 16)) % 60) + Math.sin(i + h) * 10)
  const id = `g${h}`
  return (
    <div className={`noise relative overflow-hidden ${className}`} aria-hidden>
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 90% at ${20 + (h % 60)}% 0%, ${c2}55, transparent 60%), radial-gradient(90% 80% at 100% 100%, ${c1}66, transparent 60%), var(--bg-soft)`,
        }}
      />
      <div className="grid-bg absolute inset-0 opacity-60" />
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-[8%] bottom-0 h-[70%] max-h-[300px] w-[84%]">
        <defs>
          <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={c1} stopOpacity="0.15" />
            <stop offset="1" stopColor={c1} stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {bars.map((v, i) => (
          <rect key={i} x={i * 28 + 6} y={240 - v * 2.6} width="16" height={v * 2.6} rx="8" fill={`url(#${id})`} />
        ))}
        <polyline
          fill="none"
          stroke={c2}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={bars.map((v, i) => `${i * 28 + 14},${240 - v * 2.6 - 18}`).join(' ')}
        />
      </svg>
    </div>
  )
}
