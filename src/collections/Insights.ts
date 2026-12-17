import type { CollectionConfig } from 'payload'
import { featuredField, slugField } from './fields'

export const insightTypes = [
  { label: 'White Paper', value: 'white-paper' },
  { label: 'Infographic', value: 'infographic' },
  { label: 'Report', value: 'report' },
] as const

/** White papers, infographics and reports. Shown on /insights and on related product pages. */
export const Insights: CollectionConfig = {
  slug: 'insights',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'type', 'publishedAt', '_status'], group: 'Content' },
  access: { read: () => true },
  versions: { drafts: true },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true },
    { type: 'row', fields: [
      { name: 'type', type: 'select', required: true, defaultValue: 'white-paper', options: [...insightTypes] },
      { name: 'publishedAt', type: 'date', required: true, defaultValue: () => new Date().toISOString() },
      { name: 'readTime', type: 'text', admin: { description: 'e.g. "8 min read" or "2 pages"' } },
    ] },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'cover', type: 'upload', relationTo: 'media' },
    { name: 'file', type: 'upload', relationTo: 'documents', admin: { description: 'The PDF or image visitors download.' } },
    { name: 'externalUrl', type: 'text', admin: { description: 'Optional: link to an external page instead of a file.' } },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true, admin: { position: 'sidebar', description: 'Show on these product pages.' } },
    { name: 'solutions', type: 'relationship', relationTo: 'solutions', hasMany: true, admin: { position: 'sidebar' } },
    slugField(),
    featuredField,
  ],
}
