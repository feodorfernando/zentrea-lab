import type { CollectionConfig } from 'payload'
import { orderField } from './fields'

export const Partners: CollectionConfig = {
  slug: 'partners',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'order'], group: 'Content' },
  access: { read: () => true },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'category', type: 'select', required: true, defaultValue: 'technology', options: [
      { label: 'Technology', value: 'technology' },
      { label: 'Cloud', value: 'cloud' },
      { label: 'Data & AI', value: 'data-ai' },
      { label: 'Consulting & Delivery', value: 'consulting' },
    ] },
    { name: 'logo', type: 'upload', relationTo: 'media', admin: { description: 'Transparent PNG or SVG works best.' } },
    { name: 'description', type: 'textarea' },
    { name: 'url', type: 'text' },
    orderField,
  ],
}
