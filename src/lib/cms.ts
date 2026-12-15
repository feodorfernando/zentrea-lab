import 'server-only'
import { connection } from 'next/server'
import { cache } from 'react'
import * as demo from '@/content/demo'
import type { Product, SiteSetting, Solution } from '@/payload-types'

/**
 * STATIC_SITE=1 builds a plain static site (e.g. for GitHub Pages) from src/content/demo.ts.
 * Otherwise content comes live from Payload CMS (the admin panel).
 */
export const isStatic = process.env.STATIC_SITE === '1'

export const payload = cache(async () => {
  const [{ getPayload }, { default: config }] = await Promise.all([import('payload'), import('@payload-config')])
  return getPayload({ config })
})

/* ---------- static content ---------- */
const now = new Date(0).toISOString()
const staticSolutions: Solution[] = demo.solutions.map((s, i) => ({
  ...s,
  id: i + 1,
  slug: demo.toSlug(s.title),
  order: i,
  featured: true,
  accent: s.accent as Solution['accent'],
  content: demo.solutionContent(s.summary) as unknown as Solution['content'],
  features: s.features.map((f, j) => ({ ...f, id: `${i}-${j}` })),
  _status: 'published',
  createdAt: now,
  updatedAt: now,
}))
const staticProducts: Product[] = demo.products.map((p, i) => ({
  ...p,
  id: i + 1,
  slug: demo.toSlug(p.name),
  order: i,
  featured: true,
  accent: p.accent as Product['accent'],
  ctaLabel: 'Request a demo',
  ctaUrl: '/contact',
  content: demo.productContent(p.summary) as unknown as Product['content'],
  features: p.features.map((f, j) => ({ ...f, id: `${i}-${j}` })),
  _status: 'published',
  createdAt: now,
  updatedAt: now,
}))
const staticSettings: SiteSetting = {
  id: 1,
  ...demo.settings,
  stats: demo.settings.stats.map((s, i) => ({ ...s, id: String(i) })),
  socials: demo.settings.socials.map((s, i) => ({ ...s, id: String(i) })),
}

/* ---------- queries ---------- */
const published = { _status: { equals: 'published' } } as const

export const getSolutions = cache(async (opts: { featured?: boolean } = {}): Promise<Solution[]> => {
  if (isStatic) return staticSolutions.filter((s) => !opts.featured || s.featured)
  await connection() // always render fresh CMS content
  const res = await (await payload()).find({
    collection: 'solutions',
    where: opts.featured ? { and: [published, { featured: { equals: true } }] } : published,
    sort: 'order',
    depth: 1,
    limit: 100,
  })
  return res.docs
})

export const getSolution = cache(async (slug: string): Promise<Solution | null> => {
  if (isStatic) return staticSolutions.find((s) => s.slug === slug) ?? null
  await connection()
  const res = await (await payload()).find({
    collection: 'solutions',
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })
  return res.docs[0] ?? null
})

export const getProducts = cache(async (opts: { featured?: boolean } = {}): Promise<Product[]> => {
  if (isStatic) return staticProducts.filter((p) => !opts.featured || p.featured)
  await connection()
  const res = await (await payload()).find({
    collection: 'products',
    where: opts.featured ? { and: [published, { featured: { equals: true } }] } : published,
    sort: 'order',
    depth: 1,
    limit: 100,
  })
  return res.docs
})

export const getProduct = cache(async (slug: string): Promise<Product | null> => {
  if (isStatic) return staticProducts.find((p) => p.slug === slug) ?? null
  await connection()
  const res = await (await payload()).find({
    collection: 'products',
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })
  return res.docs[0] ?? null
})

export const getSettings = cache(async (): Promise<SiteSetting> => {
  if (isStatic) return staticSettings
  await connection()
  return (await payload()).findGlobal({ slug: 'site-settings' })
})

/** Slugs to pre-build in static mode; in CMS mode pages render on demand. */
export const solutionParams = async () => (isStatic ? staticSolutions.map((s) => ({ slug: s.slug! })) : [])
export const productParams = async () => (isStatic ? staticProducts.map((p) => ({ slug: p.slug! })) : [])
