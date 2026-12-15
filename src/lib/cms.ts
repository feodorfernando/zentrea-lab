import 'server-only'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'
import type { Product, SiteSetting, Solution } from '@/payload-types'

export const payload = cache(async () => getPayload({ config }))

const published = { _status: { equals: 'published' } } as const

export const getSolutions = cache(async (opts: { featured?: boolean } = {}): Promise<Solution[]> => {
  const p = await payload()
  const res = await p.find({
    collection: 'solutions',
    where: opts.featured ? { and: [published, { featured: { equals: true } }] } : published,
    sort: 'order',
    depth: 1,
    limit: 100,
  })
  return res.docs
})

export const getSolution = cache(async (slug: string): Promise<Solution | null> => {
  const p = await payload()
  const res = await p.find({
    collection: 'solutions',
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })
  return res.docs[0] ?? null
})

export const getProducts = cache(async (opts: { featured?: boolean } = {}): Promise<Product[]> => {
  const p = await payload()
  const res = await p.find({
    collection: 'products',
    where: opts.featured ? { and: [published, { featured: { equals: true } }] } : published,
    sort: 'order',
    depth: 1,
    limit: 100,
  })
  return res.docs
})

export const getProduct = cache(async (slug: string): Promise<Product | null> => {
  const p = await payload()
  const res = await p.find({
    collection: 'products',
    where: { and: [published, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })
  return res.docs[0] ?? null
})

export const getSettings = cache(async (): Promise<SiteSetting> => {
  const p = await payload()
  return p.findGlobal({ slug: 'site-settings' })
})
