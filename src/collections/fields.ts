import type { Field } from 'payload'

const toSlug = (v: string) =>
  v
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

/** URL slug, auto-generated from the title if left blank. */
export const slugField = (from = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  admin: { position: 'sidebar', description: 'URL part. Leave blank to generate from the title.' },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.length) return toSlug(value)
        const src = data?.[from]
        return typeof src === 'string' ? toSlug(src) : value
      },
    ],
  },
})

export const orderField: Field = {
  name: 'order',
  type: 'number',
  defaultValue: 0,
  admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
}

export const featuredField: Field = {
  name: 'featured',
  type: 'checkbox',
  defaultValue: false,
  admin: { position: 'sidebar', description: 'Show on the home page.' },
}

export const accentField: Field = {
  name: 'accent',
  type: 'select',
  defaultValue: 'blue',
  admin: { position: 'sidebar', description: 'Colour used for the gradient when no image is set.' },
  options: [
    { label: 'Blue', value: 'blue' },
    { label: 'Violet', value: 'violet' },
    { label: 'Teal', value: 'teal' },
    { label: 'Amber', value: 'amber' },
    { label: 'Rose', value: 'rose' },
  ],
}

export const featuresField: Field = {
  name: 'features',
  type: 'array',
  labels: { singular: 'Feature', plural: 'Features' },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
  ],
}

export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  fields: [
    { name: 'metaTitle', type: 'text' },
    { name: 'metaDescription', type: 'textarea' },
  ],
}
