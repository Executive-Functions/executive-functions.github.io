import { catalog } from './parse.js'
import { navigation } from '../site.js'
import { env } from '$env/dynamic/private'
const files = import.meta.glob('/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
export const rows = catalog(
  Object.fromEntries(Object.entries(files).map(([file, body]) => [file.slice(9), String(body)])),
)
export const articles = rows.filter((r) => r.section === 'blog')
export const nav = navigation(articles.length > 0)
export const paths = [
  ...new Set([
    '/',
    ...nav.map((n) => n.url),
    ...rows.filter((r) => !r.listingOnly).map((r) => r.url),
  ]),
]
export const origin = new URL(env.SITE_ORIGIN || 'https://executive-functions.github.io').origin
