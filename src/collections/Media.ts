import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content' },
  access: { read: () => true },
  fields: [{ name: 'alt', type: 'text', required: true, admin: { description: 'Describe the image for screen readers and SEO.' } }],
  upload: {
    mimeTypes: ['image/*'],
    focalPoint: true,
    imageSizes: [
      { name: 'card', width: 960 },
      { name: 'hero', width: 2000 },
    ],
  },
}
