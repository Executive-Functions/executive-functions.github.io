import { describe, it, expect } from 'vitest'
import { catalog } from '../src/lib/server/parse.js'
import { navigation } from '../src/lib/site.js'
const published = '---\ntitle: Test\npublication: published\n'
const project = published + '---\nText'
describe('publishing', () => {
  it('omits drafts, their files and empty navigation', () => {
    expect(catalog({ 'blog/secret/index.md': '# Secret\n![test](private.png)' })).toEqual([])
    expect(navigation(false).map((x) => x.name)).not.toContain('Blog')
    expect(navigation(true).map((x) => x.name)).toContain('Blog')
  })
  it('resolves paths, relations and adjacent assets at the site root', () => {
    const rows = catalog({
      'projects/tool.md': project,
      'blog/essay/index.md':
        published + 'related: [projects/tool]\n---\n![A diagram](./diagram.png)',
    })
    const post = rows.find((r) => r.section === 'blog')
    expect(post?.url).toBe('/blog/essay/')
    expect(post?.html).toContain('src="/media/blog/essay/diagram.png"')
    expect(post?.related).toContain('projects/tool')
  })
  it('rejects route aliases, invalid references and contradictory flags', () => {
    expect(() => catalog({ 'blog/a.md': project, 'blog/a/index.md': project })).toThrow(/duplicate/)
    expect(() => catalog({ 'blog/a.md': published + 'related: [projects/z]\n---\n' })).toThrow(
      /relation/,
    )
    expect(() => catalog({ 'blog/a.md': published + 'draft: true\n---\n' })).toThrow(/flags/)
  })
  it('escapes markup and rejects traversal', () => {
    expect(catalog({ 'blog/test.md': project + '<script>bad()</script>' })[0].html).not.toContain(
      '<script>',
    )
    expect(() => catalog({ 'blog/x/index.md': project + '![test](../x.png)' })).toThrow(/asset/)
  })
})
