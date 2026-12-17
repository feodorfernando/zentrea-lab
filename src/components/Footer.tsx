import Link from 'next/link'
import { getProducts, getSettings, getSolutions } from '@/lib/cms'
import Logo from './Logo'

export default async function Footer() {
  const [settings, solutions, products] = await Promise.all([getSettings(), getSolutions(), getProducts()])
  const col = 'mb-4 text-xs font-semibold tracking-[0.18em] text-white uppercase'
  return (
    <footer className="bg-navy-2 text-[14px] text-white/70">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-1">
          <Logo variant="onDark" className="h-10" />
          <p className="max-w-[30ch]">Data platforms, AI and analytics, engineered for regulated, data-driven businesses.</p>
        </div>
        <div>
          <p className={col}>Solutions</p>
          <ul className="space-y-2.5">
            {solutions.slice(0, 6).map((s) => (
              <li key={s.id}><Link className="hover:text-white" href={`/solutions/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className={col}>Products</p>
          <ul className="space-y-2.5">
            {products.map((p) => (
              <li key={p.id}><Link className="hover:text-white" href={`/products/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className={col}>Company</p>
          <ul className="space-y-2.5">
            <li><Link className="hover:text-white" href="/about">About Us</Link></li>
            <li><Link className="hover:text-white" href="/partners">Partners</Link></li>
            <li><Link className="hover:text-white" href="/insights">Insights</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <p className={col}>Get in touch</p>
          <ul className="space-y-2.5">
            {settings.email && <li><a className="hover:text-white" href={`mailto:${settings.email}`}>{settings.email}</a></li>}
            {settings.phone && <li>{settings.phone}</li>}
            {settings.address && <li className="whitespace-pre-line">{settings.address}</li>}
            {settings.socials?.map((s) => (
              <li key={s.id}><a className="hover:text-white" href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-[13px] sm:flex-row">
          <p>© {new Date().getFullYear()} Zenovant Technologies. All rights reserved.</p>
          <p className="flex gap-5"><Link href="/contact" className="hover:text-white">Contact</Link><Link href="/partners" className="hover:text-white">Partners</Link></p>
        </div>
      </div>
    </footer>
  )
}
