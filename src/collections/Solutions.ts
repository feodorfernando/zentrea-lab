import type { CollectionConfig } from 'payload'
import { storyFields, accentField, featuredField, featuresField, orderField, seoField, slugField } from './fields'

export const Solutions: CollectionConfig = {
  slug: 'solutions',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'tagline', 'featured', '_status', 'updatedAt'],
    group: 'Content',
  },
  access: { read: () => true },
  versions: { drafts: true },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'tagline', type: 'text', admin: { description: 'One short line, e.g. "Pipelines that never sleep."' } },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    storyFields,
    { ...featuresField, label: 'Key capabilities' } as typeof featuresField,
    { name: 'content', type: 'richText', label: 'Detail page content' },
    slugField(),
    orderField,
    featuredField,
    accentField,
    seoField,
  ],
}
