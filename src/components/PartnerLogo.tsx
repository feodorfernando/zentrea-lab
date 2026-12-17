import type { Partner } from '@/payload-types'

const tones = ['from-navy to-brand', 'from-brand to-[#3d9bff]', 'from-[#00008a] to-[#3d9bff]', 'from-navy-2 to-[#0059b3]']

/** The partner's uploaded logo, or a neat monogram tile until one is uploaded. */
export default function PartnerLogo({ partner, className = 'h-14' }: { partner: Partner; className?: string }) {
  const logo = typeof partner.logo === 'object' && partner.logo?.url ? partner.logo : null
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    // White tile so dark logos stay visible in dark mode
    return (
      <span className={`inline-flex items-center rounded-md bg-white px-3 py-2 ${className}`}>
        <img src={logo.url!} alt={partner.name} className="h-full w-auto object-contain" />
      </span>
    )
  }
  const initials = partner.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const tone = tones[partner.name.length % tones.length]
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className={`grid aspect-square h-full place-items-center rounded-md bg-gradient-to-br ${tone} font-display text-lg font-extrabold text-white`}>{initials}</span>
      <span className="font-display text-lg leading-tight font-bold text-fg">{partner.name}</span>
    </span>
  )
}
