import { parse } from 'yaml'
import MarkdownIt from 'markdown-it'
const md = new MarkdownIt({ html: false })
/** @param {Record<string,string>} sources */
export function catalog(sources) {
  const seen = new Set()
  const rows = Object.entries(sources).map(([file, source]) => {
    const [section, ...parts] = file.replace(/(\/index)?\.md$/, '').split('/')
    const match = source.replaceAll('\r', '').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
    if (!match && /^---\r?\n/.test(source)) throw Error(file + ': unclosed frontmatter')
    const meta = match ? parse(match[1]) : {}
    if (!meta || typeof meta !== 'object' || Array.isArray(meta))
      throw Error(file + ': expected metadata mapping')
    const body = match ? match[2] : source
    const slug = meta.slug ?? parts.at(-1)
    const id = section + '/' + slug
    const url = '/' + (section === 'pages' ? slug : id) + '/'
    /** @param {string} msg */
    function fail(msg) {
      throw Error(file + ': ' + msg)
    }
    if (
      !['projects', 'blog', 'portfolio', 'pages'].includes(section) ||
      typeof slug !== 'string' ||
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
      (section === 'pages' && slug !== 'about')
    )
      fail('invalid route')
    if (seen.has(url)) fail('duplicate ' + url)
    seen.add(url)
    const title = meta.title ?? body.match(/^# (.+)$/m)?.[1]
    if (typeof title !== 'string' || !title.trim()) fail('missing title')
    const {
      publication = 'draft',
      featured = false,
      listingOnly = false,
      related = [],
      theme = 'studio',
      summary = '',
      order = 100,
      date = '',
    } = meta
    if (
      !['draft', 'published'].includes(publication) ||
      'draft' in meta ||
      typeof featured !== 'boolean' ||
      typeof listingOnly !== 'boolean' ||
      (listingOnly && section !== 'projects')
    )
      fail('invalid publication flags')
    if (
      !['studio', 'state', 'imex'].includes(theme) ||
      !Array.isArray(related) ||
      typeof summary !== 'string' ||
      !Number.isFinite(order) ||
      typeof date !== 'string' ||
      (date && (!/^\d{4}-\d\d-\d\d$/.test(date) || isNaN(Date.parse(date))))
    )
      fail('invalid metadata')
    const assets = new Set(/** @type {string[]} */ ([]))
    const tokens = md.parse(body.replace(/^# .+\n?/, ' '), {})
    for (const block of tokens)
      for (const token of block.children ?? []) {
        const key = token.type === 'image' ? 'src' : 'href'
        const dest = String(token.attrGet(key) ?? '')
        if (token.type === 'image' && !token.content.trim()) fail('image needs alt text')
        if (!dest || /^(https?:|mailto:|\/|#)/.test(dest)) continue
        const name = dest.replace(/^\.\//, '')
        if (!file.endsWith('/index.md') || !/^[-\w.]+\.(png|webp|jpe?g|gif|pdf|zip)$/i.test(name))
          fail('invalid local asset ' + dest)
        assets.add(name)
        token.attrSet(key, '/media/' + id + '/' + name)
      }
    const html = md.renderer.render(tokens, md.options, {})
    return {
      misc: section === 'projects' && parts[0] === 'misc',
      id,
      url,
      title: String(title),
      section,
      summary: String(summary),
      date: String(date),
      theme: String(theme),
      publication,
      featured: Boolean(featured),
      listingOnly: Boolean(listingOnly),
      order: Number(order),
      related: /** @type {string[]} */ (related),
      html,
      file,
      assets: [...assets],
    }
  })
  for (const row of rows)
    for (const ref of row.related)
      if (
        !rows.some(
          (r) =>
            r.id === ref &&
            (row.publication === 'draft' || (r.publication === 'published' && !r.listingOnly)),
        )
      )
        throw Error(row.file + ': invalid relation ' + ref)
  return rows
    .filter((r) => r.publication === 'published')
    .sort((a, b) => a.order - b.order || b.date.localeCompare(a.date) || a.id.localeCompare(b.id))
}
