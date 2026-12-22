import { articles, origin } from '$lib/server/site'
import { brand } from '$lib/site'
import MarkdownIt from 'markdown-it'
const escape = new MarkdownIt().utils.escapeHtml
export const prerender = true
export const GET = () =>
  new Response(
    '<rss version="2.0"><channel><title>' +
      brand +
      '</title><link>' +
      origin +
      '/</link><description>Studio writing</description>' +
      articles
        .map(
          (a) =>
            '<item><title>' +
            escape(a.title) +
            '</title><link>' +
            origin +
            a.url +
            '</link><guid>' +
            origin +
            a.url +
            '</guid><description>' +
            escape(a.summary) +
            '</description></item>',
        )
        .join('') +
      '</channel></rss>',
    { headers: { 'Content-Type': 'application/rss+xml' } },
  )
