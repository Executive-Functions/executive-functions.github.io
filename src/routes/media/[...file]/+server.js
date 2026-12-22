import { rows } from '$lib/server/site'
import { readFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { error } from '@sveltejs/kit'
export const prerender = true
const files = new Map(
  rows
    .filter((r) => !r.listingOnly)
    .flatMap((r) =>
      r.assets.map((name) => [r.id + '/' + name, 'content/' + dirname(r.file) + '/' + name]),
    ),
)
export const entries = () => Array.from(files.keys(), (file) => ({ file }))
/** @type {import('./$types').RequestHandler} */
export function GET({ params }) {
  const path = files.get(params.file)
  if (!path) error(404)
  return new Response(new Uint8Array(readFileSync(path)))
}
