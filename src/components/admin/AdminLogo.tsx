export default function AdminLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em' }}>
      <AdminIcon />
      <span>Zentrea <span style={{ fontWeight: 400, opacity: 0.6 }}>Lab</span></span>
    </div>
  )
}

export function AdminIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="zla" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b5bfd" />
          <stop offset="1" stopColor="#00b3a4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#zla)" />
      <path d="M10 11h12l-12 10h12" stroke="white" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
