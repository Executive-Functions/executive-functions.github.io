# Executive ƒ(x)nctions

Static studio site for Executive Functions LLC. The [v0.1 specification](docs/Executive_Functions_Website_Specification_v0.1.md) and subsequent owner decisions govern the implementation.

## Development

Use Node 24 and npm. Run `npm ci`, then `npm run dev`. Run `npm run check` for Svelte and JavaScript diagnostics, `npm test` for Vitest, and `npm run build` to prerender into `build/`. Use `npm run preview` or `python3 -m http.server 4173 --directory build` to inspect the result. Serve at the domain root. Opening files directly will not resolve root-relative links.

Svelte 5, SvelteKit 2, Vite and adapter-static generate HTML and route data. No backend or SPA fallback is required. The build copies the prerendered missing-page layout to 404.html. SvelteKit currently emits deprecation notices for its generated root component. The checked application sources are clean.

## Publishing

Place Markdown in `content/projects`, `content/portfolio` or `content/blog`. About lives in `content/pages/about.md`. Use either `name.md` or `name/index.md`. A nested project under `projects/misc/` appears under Other utilities. Routes are always /section/slug/ regardless of nesting. Slugs default to the file stem or entry directory. Use lowercase letters, digits and single hyphens. Names must be unique within their section.

A safe starting file for local editing follows.

```md
---
title: Working title
summary: Short description for the index.
publication: draft
---

## Context
```

- Title comes from metadata or an H1. Omitted frontmatter or publication defaults to draft. Set publication to published only after review. This controls the website entry alone. Never infer product availability from it. Keep confidential files outside a public repository, including draft material.
- Optional fields include slug, ISO date (YYYY-MM-DD), numeric order (ascending, then newest first), featured (Home and mobile menu for projects), listingOnly (summary without a detail route), and related (a YAML array of section/slug IDs). Related links are bidirectional. Published references must resolve to published detail pages. Use ordinary headings for role, constraints, evidence and outcomes as applicable.
- Use relative filenames such as `![Description](diagram.png)` or `[Download](guide.pdf)` next to index.md. Only referenced published files are emitted under /media/section/slug/. Supported extensions are png, jpg, jpeg, webp, gif, pdf and zip. Use simple filenames. Use root-relative paths for site links. Everything in static is public.
- YAML and markdown-it run on the server at build time. Raw HTML is disabled. Tables, lists and fenced code use Markdown syntax. Custom displays belong in reviewed Svelte components. The parser and route data live in src/lib/server and src/routes/[...path]. The media route alone may have zero prerender entries.
- Blog navigation and /blog/ appear with the first published article. An empty RSS channel exists at /rss.xml until then, with discovery enabled only when populated. Sitemap and sharing metadata use SITE_ORIGIN.

## Design and review

The exact violet, slate, cool white, green and blue values are in src/routes/site.css. Open Props supplies spacing scales. Owned components use native links and a modal dialog with Escape and focus return. No Open Props UI source was copied. The font packages are bundled locally. Font OFL and Open Props MIT notices are in static.

Wordmark.svelte keeps the function glyph and scaled parentheses together. The Noto Sans treatment is provisional. To audition the alternate, change --mark-face to 'Noto Serif Variable' and --mark-style to italic. Final specimen-specific widths and period weight remain open. Plane.svelte takes the two breakpoints, height and diagonal rises as CSS properties. Header.svelte translates the whole plane on desktop and crossfades the marks. The 900px breakpoint, spacing, timing, blue rule and tagline placement are refinements for review. The tagline is a single heading above the philosophy section. Reduced motion uses a static Home header. Mobile uses the floating dialog trigger. Footer navigation remains available without JavaScript.

The owner deferred both State and Im/Ex pages. Their summaries are listing-only. The theme field is reserved as an article class for future scoped styling. Add the approved layouts, identity tokens and actual Im/Ex image before removing listingOnly. No product links or release claims have been inferred. Portfolio has no approved entries. Mission phrasing and new explanatory prose remain subject to review. Set contact in src/lib/site.js to an approved URL or mailto link to enable About and footer contact. No historical contact details or original PDFs are distributed.

## GitHub Pages

1. In repository Settings → Pages, choose GitHub Actions. Review the github-pages environment and restrict deployment to main.
2. The workflow checks pull requests. A push or manual workflow run on main builds and uploads build/ and deploys via the official Pages actions. Only the deployment job receives pages write and OIDC permissions. See [GitHub's custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
3. The default origin is https://executive-functions.github.io. When DNS, domain verification and the Pages custom domain are ready, set the repository Actions variable SITE_ORIGIN to https://executivefunctions.io and rebuild. No CNAME or domain switch is assumed.
4. After deployment check direct loads and refreshes of /projects/, /about/, /portfolio/, a missing URL, /sitemap.xml and /rss.xml. Verify keyboard navigation, mobile dismissal, browser history and reduced motion. No live deployment or WCAG certification is implied.
