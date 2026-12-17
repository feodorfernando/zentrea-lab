import type { CollectionConfig } from 'payload'

/** Downloadable files: product sheets, white papers, reports, infographics. */
export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: { singular: 'Document', plural: 'Documents' },
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title', 'filename', 'filesize', 'updatedAt'] },
  access: { read: () => true },
  fields: [{ name: 'title', type: 'text', required: true }],
  upload: { mimeTypes: ['application/pdf', 'image/*'] },
}
