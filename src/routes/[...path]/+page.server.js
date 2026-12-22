import { paths, rows, nav } from '$lib/server/site'
import { error } from '@sveltejs/kit'
export const entries = () => [...paths, '/missing/'].map((url) => ({ path: url.slice(1, -1) }))
/** @type {import('./$types').PageServerLoad} */
export function load({ url }) {
  const path = url.pathname
  if (!paths.includes(path) && path !== '/missing/') error(404)
  const entry = rows.find((r) => r.url === path && !r.listingOnly)
  const section = path.split('/')[1]
  const items = rows
    .filter((r) =>
      entry
        ? r.related.includes(entry.id) || entry.related.includes(r.id)
        : section
          ? r.section === section
          : r.featured && r.section === 'projects',
    )
    .map(({ url, title, summary, listingOnly, date, theme, misc }) => ({
      url,
      title,
      summary,
      listingOnly,
      date,
      theme,
      misc,
    }))
  return {
    path,
    entry,
    items,
    title:
      entry?.title ?? nav.find((n) => n.url === path)?.name ?? (section ? 'Page not found' : ''),
    theme: entry?.theme ?? 'studio',
  }
}
