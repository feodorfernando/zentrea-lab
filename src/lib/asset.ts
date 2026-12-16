/** Prefixes a /public file path with the site's base path (needed when hosted under /<repo> on GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`
