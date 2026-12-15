import Link from 'next/link'
import { getSettings, getSolutions } from '@/lib/cms'
import Logo from './Logo'

export default async function Footer() {
  const [settings, solutions] = await Promise.all([getSettings(), getSolutions()])
  return (
    <footer className="border-t border-line bg-bg-soft text-[13px] text-muted">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo className="text-base text-fg" />
          <p className="max-w-[28ch]">Data platforms, AI and analytics — engineered with care.</p>
        </div>
        <div>
          <p className="mb-3 font-medium text-fg">Solutions</p>
          <ul className="space-y-2">
            {solutions.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link className="hover:text-fg" href={`/solutions/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-medium text-fg">Company</p>
          <ul className="space-y-2">
            <li><Link className="hover:text-fg" href="/products">Products</Link></li>
            <li><Link className="hover:text-fg" href="/about">About</Link></li>
            <li><Link className="hover:text-fg" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-medium text-fg">Get in touch</p>
          <ul className="space-y-2">
            {settings.email && <li><a className="hover:text-fg" href={`mailto:${settings.email}`}>{settings.email}</a></li>}
            {settings.phone && <li>{settings.phone}</li>}
            {settings.address && <li className="whitespace-pre-line">{settings.address}</li>}
            {settings.socials?.map((s) => (
              <li key={s.id}><a className="hover:text-fg" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-line py-6 sm:flex-row">
        <p>© {new Date().getFullYear()} Zentrea Lab. All rights reserved.</p>
        <p>Designed &amp; built in-house.</p>
      </div>
    </footer>
  )
}
