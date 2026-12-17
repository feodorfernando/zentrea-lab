'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '/solutions', label: 'Solutions' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About Us' },
  { href: '/partners', label: 'Partners' },
  { href: '/contact', label: 'Contact Us' },
]

export type NavProduct = { name: string; slug: string; category: string | null; tagline: string | null }

const Chevron = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 12 12" className={`size-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="m3 4.5 3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function Nav({ products = [] }: { products?: NavProduct[] }) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false) // desktop Products drop-down
  const [mobileProducts, setMobileProducts] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const pathname = usePathname()
  const showMenu = () => { clearTimeout(closeTimer.current); setMenu(true) }
  const hideMenu = () => { closeTimer.current = setTimeout(() => setMenu(false), 120) }

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 12)
    setHidden(y > 400 && y > prev && !open && !menu)
  })
  useEffect(() => { setOpen(false); setMenu(false) }, [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <motion.header
      animate={{ y: hidden ? -72 : 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        open ? 'border-b border-line bg-bg' : scrolled ? 'glass border-b border-line shadow-[0_1px_12px_rgba(0,0,92,0.06)]' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-14 items-center justify-between">
        <Link href="/" aria-label="Zenovant Technologies home">
          <Logo className="h-8 sm:h-10" />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const active = pathname.startsWith(l.href)
            const dropdown = l.href === '/products' && products.length > 0
            return (
              <li
                key={l.href}
                className="relative"
                onMouseEnter={dropdown ? showMenu : undefined}
                onMouseLeave={dropdown ? hideMenu : undefined}
              >
                <Link
                  href={l.href}
                  className={`relative rounded-[4px] px-3.5 py-2 text-[14px] font-medium transition-colors ${
                    active ? 'text-brand' : 'text-fg/75 hover:text-brand'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-x-3 -bottom-[13px] -z-10 h-[2px] bg-brand"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="inline-flex items-center gap-1">
                    {l.label}
                    {dropdown && <Chevron open={menu} />}
                  </span>
                </Link>
                {dropdown && (
                  <button
                    className="sr-only focus:not-sr-only focus:absolute focus:top-full focus:left-3 focus:text-xs"
                    aria-expanded={menu}
                    aria-controls="products-menu"
                    onClick={() => setMenu((m) => !m)}
                  >
                    Show products menu
                  </button>
                )}
                {dropdown && (
                  <AnimatePresence>
                    {menu && (
                      <motion.div
                        id="products-menu"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 w-[440px] -translate-x-1/2 pt-4"
                      >
                        <div className="overflow-hidden rounded-lg border border-line bg-card shadow-[0_24px_60px_-20px_rgb(0_0_92/0.35)]">
                          <div className="grid gap-1 p-3">
                            {products.map((p) => (
                              <Link
                                key={p.slug}
                                href={`/products/${p.slug}`}
                                className={`group flex items-start gap-4 rounded-md p-4 transition-colors hover:bg-bg-soft ${
                                  pathname === `/products/${p.slug}` ? 'bg-bg-soft' : ''
                                }`}
                              >
                                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-navy font-display text-sm font-extrabold text-white dark:bg-brand">
                                  {p.name.replace(/^Zenovant\s+/, '').slice(0, 2).toUpperCase()}
                                </span>
                                <span className="min-w-0">
                                  {p.category && <span className="block text-[11px] font-semibold tracking-[0.14em] text-brand uppercase">{p.category}</span>}
                                  <span className="block font-display text-[16px] font-bold text-fg">{p.name}</span>
                                  {p.tagline && <span className="block text-[13px] text-muted">{p.tagline}</span>}
                                </span>
                                <span className="ml-auto self-center text-brand opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden>›</span>
                              </Link>
                            ))}
                          </div>
                          <div className="flex items-center justify-between border-t border-line bg-bg-soft px-7 py-4 text-[13px]">
                            <Link href="/products" className="font-semibold text-brand hover:underline">All products ›</Link>
                            <Link href="/contact" className="font-medium text-fg/75 hover:text-brand">Request a demo</Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/contact" className="btn-primary ml-2 hidden !px-4 !py-2 text-[13px] md:inline-flex">
            Contact our experts <span aria-hidden>›</span>
          </Link>
          <button
            className="grid size-9 place-items-center lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-full bg-fg transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-fg transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="container-x max-h-[calc(100svh-3.5rem)] overflow-y-auto lg:hidden"
          >
            {links.map((l, i) => (
              <motion.li
                key={l.href}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i + 0.1 }}
              >
                {l.href === '/products' && products.length > 0 ? (
                  <div className="border-b border-line">
                    <button
                      className="flex w-full items-center justify-between py-4 text-2xl font-semibold tracking-tight"
                      aria-expanded={mobileProducts}
                      onClick={() => setMobileProducts((m) => !m)}
                    >
                      {l.label}
                      <Chevron open={mobileProducts} />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileProducts && (
                        <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                          <div className="space-y-1 pb-4 pl-1">
                            {products.map((p) => (
                              <Link key={p.slug} href={`/products/${p.slug}`} className="block py-2">
                                <span className="block text-lg font-semibold text-fg">{p.name}</span>
                                {p.category && <span className="block text-sm text-muted">{p.category}</span>}
                              </Link>
                            ))}
                            <Link href="/products" className="block py-2 font-semibold text-brand">All products ›</Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link href={l.href} className="block border-b border-line py-4 text-2xl font-semibold tracking-tight">
                    {l.label}
                  </Link>
                )}
              </motion.li>
            ))}
            <li className="py-6" />
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
