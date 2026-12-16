import { asset } from '@/lib/asset'

/** Zenovant Technologies logo: navy wordmark on light backgrounds, white wordmark in dark mode. */
export default function Logo({ className = 'h-8' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset('/brand/logo-light.png')} alt="Zenovant Technologies" className="h-full w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset('/brand/logo-dark.png')} alt="Zenovant Technologies" className="hidden h-full w-auto dark:block" />
    </span>
  )
}
