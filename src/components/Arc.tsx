/** The big blue ring used on navy bands (echoes the orbit in the logo). Position it so only an arc shows. */
export default function Arc({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 600" className={`pointer-events-none absolute ${className}`}>
      <defs>
        <linearGradient id="arc-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d9bff" />
          <stop offset="1" stopColor="#0073e6" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="300" r="255" fill="none" stroke="url(#arc-g)" strokeWidth="90" />
    </svg>
  )
}
