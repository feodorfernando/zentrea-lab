/**
 * Builds the site as plain static files in ./out (for GitHub Pages or any static host).
 * The admin panel and API need a server, so they are set aside during this build and restored after.
 *
 *   npm run build:static                      → site served from the domain root
 *   BASE_PATH=/zentrea-lab npm run build:static → site served from /zentrea-lab (GitHub project pages)
 */
import { execSync } from 'node:child_process'
import { existsSync, renameSync, rmSync, writeFileSync } from 'node:fs'

const moves = [
  ['src/app/(payload)', '.static-stash/payload'],
  ['src/app/(frontend)/contact/actions.ts', '.static-stash/actions.ts'],
]
// Server Actions can't exist in a static export; the static site uses StaticContactForm instead.
const stub = `export type ContactState = { ok: boolean; message: string } | null
export async function submitContact(_p: ContactState, _f: FormData): Promise<ContactState> {
  return null
}
`

rmSync('.static-stash', { recursive: true, force: true })
execSync('mkdir -p .static-stash')
for (const [from, to] of moves) if (existsSync(from)) renameSync(from, to)
writeFileSync(moves[1][0], stub)
try {
  rmSync('.next', { recursive: true, force: true })
  execSync('next build', { stdio: 'inherit', env: { ...process.env, STATIC_SITE: '1' } })
  // GitHub Pages: don't run Jekyll (it hides the _next folder)
  execSync('touch out/.nojekyll')
} finally {
  rmSync(moves[1][0], { force: true })
  for (const [from, to] of moves) if (existsSync(to)) renameSync(to, from)
  rmSync('.static-stash', { recursive: true, force: true })
}
