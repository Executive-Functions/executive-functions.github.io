import { nav, origin, rows } from '$lib/server/site'
export function load() {
  return {
    nav,
    origin,
    major: rows
      .filter((r) => r.featured && !r.listingOnly && r.section === 'projects')
      .map(({ url, title }) => ({ url, title })),
  }
}
