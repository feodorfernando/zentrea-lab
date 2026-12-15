export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-[-0.03em] ${className}`}>
      <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
        <defs>
          <linearGradient id="zl" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--brand)" />
            <stop offset="1" stopColor="var(--brand-2)" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#zl)" />
        <path d="M10 11h12l-12 10h12" stroke="white" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>
        Zentrea<span className="font-normal text-muted"> Lab</span>
      </span>
    </span>
  )
}
