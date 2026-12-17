import { asset } from '@/lib/asset'

/**
 * Zenovant Technologies logo. "auto" shows the navy wordmark on light backgrounds and the white
 * wordmark in dark mode; "onDark" always shows the white wordmark (for navy sections).
 */
export default function Logo({ className = 'h-8', variant = 'auto' }: { className?: string; variant?: 'auto' | 'onDark' }) {
  if (variant === 'onDark')
    return (
      <span className={`inline-flex items-center ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset('/brand/logo-dark.png')} alt="Zenovant Technologies" className="h-full w-auto" />
      </span>
    )
  return (
    <span className={`inline-flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset('/brand/logo-light.png')} alt="Zenovant Technologies" className="h-full w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset('/brand/logo-dark.png')} alt="Zenovant Technologies" className="hidden h-full w-auto dark:block" />
    </span>
  )
}
