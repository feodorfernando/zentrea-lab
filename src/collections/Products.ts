import type { CollectionConfig } from 'payload'
import { storyFields, accentField, featuredField, featuresField, orderField, seoField, slugField } from './fields'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'featured', '_status', 'updatedAt'],
    group: 'Content',
  },
  access: { read: () => true },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'category', type: 'text', admin: { description: 'e.g. "Analytics platform"' } },
    { name: 'tagline', type: 'text' },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'gallery',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'Extra screenshots for the detail page.' },
    },
    storyFields,
    { ...featuresField, label: 'Key capabilities' } as typeof featuresField,
    {
      type: 'row',
      fields: [
        { name: 'ctaLabel', type: 'text', defaultValue: 'Request a demo' },
        { name: 'ctaUrl', type: 'text', defaultValue: '/contact' },
      ],
    },
    { name: 'content', type: 'richText', label: 'Detail page content' },
    slugField('name'),
    orderField,
    featuredField,
    accentField,
    seoField,
  ],
}
