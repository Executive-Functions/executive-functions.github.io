# Executive ƒ(x)nctions — Website implementation specification

**Revision:** 0.1 — initial Codex handoff  
**Date:** 2026-12-22  
**Owner:** Grant Weldon, Executive Functions LLC  
**Target:** `Executive-Functions/executive-functions.github.io`, the organization-level GitHub Pages website; intended canonical domain: `https://executivefunctions.io`  
**Status:** Approved design direction; implementation and content refinement to follow.

## 1. Purpose and project boundaries

Build the public website for Executive Functions LLC, a parent studio, software publisher, and professional portfolio. It should demonstrate Grant's capabilities through real projects, prior professional and academic work, and writing, rather than resemble a generic agency landing page or résumé template.

The site must be both a finished presentation and an extensible, Git-native publishing foundation. The first release is a minimum polished product: a small set of complete, cohesive experiences with room to grow.

**Core proposition:** Working systems can still create chronic friction. Small, thoughtfully designed tools and integrations can remove recurring burdens and restore capacity to individuals and organizations. The website itself should exemplify this philosophy.

**Established brand copy**
- Display name: **Executive ƒ(x)nctions**.
- Compact typemark: **Exec.ƒ(x)s**.
- Tagline: **Why be frustrated when you can be ƒ(x)nctional?**
- Vision: **A world in which everyone is empowered to be the CEO of their own life.**
- Mission intent: Create software that reduces the burden on executive functioning. Final public wording is subject to owner review; do not substitute the vision for the mission.
- Design philosophy: **Continuation of principle, not precedent.**
- Aesthetic description: **Forward-looking classicism.**
- Additional established historical line, available for selective use: **Right-sized solutions for everyday burdens.**

Use restrained, substantive copy. Avoid invented customer results, testimonials, claims of availability, company scale, affiliations, publishing history, or other promotional filler.

## 2. Scope and information architecture

### Initial release

| Area | Requirement |
|---|---|
| Home | Studio identity, animated desktop masthead, tagline, design philosophy exposition, selected projects, mission/vision |
| Projects | Index of studio projects and a flexible category for smaller/miscellaneous utilities |
| State | Dedicated technical project page with its approved independent visual identity |
| Im/Ex | Dedicated project page with its approved independent visual identity |
| Portfolio | Index and reusable case-study/portfolio-entry template; content supplied or approved by Grant |
| About | Combined About and Contact page; fuller mission, vision, philosophy and professional background |
| Blog | Working article ingestion, index, article layout and associated metadata; hide public navigation when no published articles exist |
| Footer | Studio attribution, relevant navigation and approved public contact details |

The primary desktop navigation is **Projects · Portfolio · Blog (conditional) · About**. The compact typemark links to Home. No dedicated Contact tab is needed. Major projects are accessible from the Projects menu/index and Home; miscellaneous projects need not receive elaborate custom pages. A Projects dropdown/disclosure is an acceptable implementation, but the index must remain directly accessible.

**Projects vs. Portfolio:** Projects are studio products, research and utilities being developed, maintained or published. Portfolio items document professional, academic or certification work and the owner's specific contribution even when the work does not belong to the studio. Examples include University of Cincinnati senior design and Tech Expo work and certification mini-projects; do not invent their titles, outcomes or scope. Prepare templates and only publish entries with usable, verified content.

### Future expansion (not initial deliverables)
- Synergy receives a top-level navigation item when ready, while retaining a Projects reference where appropriate.
- Other studio projects can be added through content entries; major projects can graduate to a custom layout.
- Presage OS/Apps and other sufficiently distinct brands may have independent pages or sites rather than a shared header; link to them with studio attribution when appropriate.
- More blog posts, documentation, downloadable resources and technical demonstrations.
- No requirement to develop or publish those products as part of this website task.

Navigation is configuration-driven; adding or promoting a project should not require rewriting the masthead. No public coming-soon tabs, dead links, or artificial sample entries just to fill the navigation.

## 3. Design philosophy and visual system

**The continuity is in the principles, not in a mandatory visual uniform.** Shared composition, structural motion, restraint, typography judgment and navigational behavior should connect products; their own content areas may have substantially different visual languages.

- Prefer sharp, timeless, thoughtful design over trendy gradients, gratuitously rounded cards, or ornamental complexity.
- Use proportion, alignment, typography and negative space to establish hierarchy.
- Keep text informational and controls purposeful. Do not introduce generic agency marketing sections or stock imagery.
- Motion should express structural relationships and clarify a transition, not delay access.
- Executive Functions studio pages should visibly use the stepped diagonal language. State and Im/Ex require only the shared masthead/navigation continuity, not forced diagonals in every content section.
- Use original assets or original functional illustrations. Respect source assets rather than recreating a convenient generic stand-in.

### 3.1 Studio palette — authoritative source values

| Role | Hex |
|---|---|
| Violet, primary brand plane | `#630FBF` |
| Cool white, primary text | `#DDE8E8` |
| Dark slate, base plane | `#2B4749` |
| Green, secondary accent | `#05A34C` |
| Blue, primary accent | `#109AE5` |

The original palette PDF is authoritative; earlier conversational mockups used approximations. Complementary darker/lighter surfaces may be derived when useful. Test accessible contrast for actual text and controls. The accent colors need not be used for small text where contrast is insufficient; use higher-contrast semantic variants while retaining the identity.

### 3.2 Typography and mathematical notation

The card's embedded fonts were identified from the original PDF:
- **Noto Sans SemiBold**: full wordmark and tagline.
- **Noto Sans Light**: name/title/contact-style text on the left.
- **Noto Sans Condensed Medium**: compact right-hand contact text.

The separate typemark specimen uses:
- Noto Serif SemiCondensed Medium Italic for principal letterforms including ƒ;
- Noto Serif Italic for the parenthesized (x);
- Noto Serif Bold for the period in the compact typemark.

**Confirmed:** Both full and compact typemarks must contain the mathematical/function letter **ƒ** (U+0192) and the parenthesized x as styled in the source. The inline mathematical segment should retain the smaller scale and characteristic proportions; the card's (x) is approximately 84% of the surrounding type size. Do not substitute a normal f or render the entire mark with a generic math typesetter. Use real text with styled spans, preserving a coherent accessible name, or an equivalent faithful vector treatment with accessible text. Match the supplied specimen when resolving the exact x styling, baseline and kerning.

**Open typography decision:** The owner has not settled whether the italic serif specimen replaces the sans-serif masthead or serves as an alternative typemark. For the first implementation, provisionally use Noto Sans for both expanded and compact studio marks to preserve continuity during motion. Implement through a reusable wordmark component and tokens so the owner can test the serif specimen without reworking layout. Do not treat this provisional selection as settled branding.

Use legible body weights and line heights. Noto Sans is the default studio and Im/Ex family; State uses a classical serif display face, sans-serif body, monospace for code/syntax (specific serif/mono selection open; Noto Serif is a reasonable initial choice). Use appropriately licensed webfont files or locally bundled font packages; retain required font license notices, include the relevant glyphs, and avoid layout shifts. Do not assume font subsets embedded in the PDFs are suitable webfont assets.

### 3.3 Canonical angular motif

The original business card consists of a violet plane above slate, divided by an ascending stepped diagonal: left diagonal, flat middle segment, right diagonal. The two slopes are approximately parallel; the horizontal middle segment is essential to the visual language.

For orientation, the front reference is approximately 1201 × 686 pixels and the interior boundary runs through roughly (0,406), (185,318), (744,318), (1201,99). These approximate points are a guide, not a mandate to stretch a raster or distort angles. The original is the reference. Express the motif with a shared CSS geometry component or equivalent SVG/clipping primitive, preserving a consistent visual slope (~26° relative to horizontal) across aspect ratios where practical.

Supported variations:
- Original and horizontal reflection (reverse orientation).
- Translation, clipping, selective layer separation, and color changes.
- Configurable segment length, position, height and colors for use in section boundaries.
- No mechanical every-other-section reflection rule; choose according to the composition.

Use sparingly. Conventional rectilinear content sections provide contrast and readability.

## 4. Home experience and responsive behavior

### 4.1 Desktop arrival and contraction

The first visit to Home evokes the front of the original business card at webpage scale: a substantial purple plane, two-line full typemark arranged with its distinctive offset, and a slate region containing the studio introduction and tagline toward the right. Keep the identity and tagline the focus; professional details may support the composition without mechanically copying the entire business card or its old contact data.

The hero **becomes** the header as the visitor scrolls. Final accepted motion:
1. Treat the entire stepped boundary as one continuous surface.
2. Translate the violet surface **upward and leftward**; do not independently morph the polygon segments.
3. The original left diagonal passes offscreen. The retained central horizontal segment becomes the clean flat bottom of the compact violet masthead, terminating in the original right diagonal.
4. The full typemark contracts/recomposes into **Exec.ƒ(x)s** inside the compact purple region, slightly above and left of the slate navigation.
5. Navigation is visible in the slate region immediately to its right; the final result is a sharp, compact, asymmetrically composed bar. Shared glyph alignment during contraction may be explored; a controlled transition is sufficient.
6. The tagline moves or resolves naturally into the heading introducing the studio philosophy in the content below. Avoid duplicate focusable or screen-reader-exposed versions.
7. The compact masthead persists while scrolling and navigating.

Retain slope and geometry during translation. Prefer translation of an oversized clipped plane rather than independently interpolating polygon vertices, consistent with the refined design. Use natural document scrolling; no scroll hijacking, forced wait, or timed splash screen. Keep layout stable, content and navigation usable even if animation is unavailable. Use a performant scroll-linked enhancement with a straightforward fallback and a reduced-motion presentation. Exact duration, distance and responsive breakpoints are implementation refinements.

Internal pages entered directly should render the compact masthead from the outset. Returning to Home must not impose a compulsory replay. On project navigation, the shared header can smoothly interpolate theme colors into the new identity; the main content should transition with a restrained fade. Ensure the destination content is accessible immediately and the final theme remains correct on direct entry, back/forward, and interrupted navigation.

### 4.2 Mobile

Use the approved **hybrid static introductory masthead**: a shallower violet area with the full two-line wordmark, followed by slate content and the tagline. Put a **floating hamburger control at the upper-right**, anchored independently of the wordmark, visible as users scroll; no full-width persistent bar is required. On interior pages, support a space-efficient compact identity.

Do **not** make the desktop contraction animation a requirement on mobile. For the first version use a static composition with natural scrolling. The menu should reveal accessible navigation, including major project links and the conditional Blog. A sharp angular overlay/panel can be explored, but this panel shape is not a settled requirement; usability comes first. Include keyboard support, meaningful accessible labeling, Escape and dismissal behavior, focus management and appropriate touch targets. Avoid overlap between floating navigation, wordmark and body content. Honor device safe areas.

### 4.3 Home narrative

1. Identity and tagline (arrival).
2. The original tagline becomes the heading of philosophy exposition: functional adequacy is not operational efficiency; overlooked repeated friction can create substantial aggregate cost.
3. Selected projects, initially State and Im/Ex, as examples of applied philosophy.
4. Vision and mission, expressed succinctly and linked to About for deeper context. The ordering of project/mission blocks within the narrative may be refined for composition.
5. Further navigation and footer.

Use original/reflected stepped geometry between selected studio sections; do not decorate every element. The design should feel like a single coherent architectural composition, not a collection of nested marketing cards.

## 5. Product-specific identities and truthfulness

### 5.1 State — technical utility

**Character:** classical, understated, industrial, Unix-inspired technical documentation. Native to the conceptual tradition of Unix utility pages, but more graphic and carefully composed. Not a retro terminal theme. The lowercase white serif mark is central.

| Role | Working palette |
|---|---|
| Uniform charcoal canvas | `#202629` |
| Raised gray panel | `#303739` |
| Light gray aside | `#C3C8C3` |
| Primary near-white | `#F0F2EF` |
| Verdigris accent | `#559B80` |

**Verdigris supersedes jade**: keep the slightly cooler/bluer cast. Use light/dark variants for diagram and text contrast if needed. Prefer a uniform canvas throughout content and clean fades between content tabs/views if present. Fine verdigris diagrams, understated rules, whitespace, square gray panels and light-gray asides for supplementary commentary. No mandatory parchment background, gold/brass accent, gradients or ornamental card stacks. Brief observations can use a marginal green rule.

Use a technical overview and extensible documentation layout (Overview, Documentation, Examples, Source when actual resources exist). Functional diagrams are preferable to stock art; a process-sharing conceptual graphic can introduce the utility, but distinguish intended behavior from implemented API. State is a developing state utility intended to expose a common, composable interface for state across independent software components. Do not invent commands, benchmarks, operational guarantees, compatibility, binaries, repo links or release status. Any draft tagline such as “Shared state. Simple interface.” is provisional copy.

### 5.2 Im/Ex — Copado import/export browser extension

**Character:** direct, practical, approachable; a light white-and-blue identity derived from the owner's original Im/Ex icon (white rounded rectangular badge with cyan-blue outline and wordmark).

| Role | Provisional working palette (verify against source icon) |
|---|---|
| Icon blue | `#009AD6` |
| White | `#FFFFFF` |
| Near-white blue-gray canvas | `#F4FAFC` |
| Pale blue-gray panel | `#DFEFF5` |
| Dark blue-gray ink | `#193D4D` |

Use the actual icon, appropriately sized and with transparent padding handled so it reads well; do not replace it with generic import/export art. Light Noto Sans typography, soft functional details informed by the icon, substantive whitespace. Corners can be subtly rounded here, but do not impose the studio's geometry or State's sobriety on every product element.

**Content facts:** Grant independently coded Im/Ex himself, with the basic functionality working. It addresses unnecessary repetitive effort in Copado release-management import/export workflows. It is an existing project being prepared for public release, not currently represented as a published extension. Planned distribution: freeware via Chrome Web Store once ready. Source publication undecided; do not call it open source. Do not imply client sponsorship or involvement, publish private client details, or suggest official endorsement by Copado.

The website can be built independently of extension restoration, Manifest V3 migration if applicable, testing and Web Store submission. Show only verified links; no false install button or release date. Provide a route for eventual usage instructions and privacy disclosures appropriate to actual extension behavior, not invented privacy guarantees.

## 6. Technical foundation

Carry over Synergy's general frontend approach, excluding its app-specific persistence, graph and scheduling infrastructure.

- **Svelte 5 + SvelteKit**, Vite tooling; use static site generation/prerendering and a suitable static adapter for GitHub Pages.
- **JavaScript with JSDoc typing**, not TypeScript as the primary source language. Use JS checking/typing where useful.
- **Open Props** as a low-level token and sensible scale substrate (spacing, type, sizing, easing, animation, etc.).
- Selectively adopt/adapt **Open Props UI** (HTML/CSS source) into owned Svelte components, including necessary CSS dependencies. It is not a requirement to install an opaque component framework.
- Ordinary semantic CSS, scoped Svelte styles and native CSS custom properties. **Do not adopt Tailwind as the main styling architecture.**
- Establish a hierarchy of Open Props base scales → studio semantic tokens → project semantic overrides. Brand-specific values in this specification take precedence.
- Use native CSS and small, composable motion primitives where feasible; avoid heavy animation runtimes without a demonstrated need.
- Vitest for useful deterministic unit tests (content parsing, publication rules, routes/theme selection); choose minimal suitable browser tests or manual verification for interactions.
- GitHub Actions for build/test and static Pages deployment. Verify the current supported configurations in official documentation when implementing.

Keep dependencies conservative. Codex may select a Markdown/frontmatter parser, optional syntax highlighter, and accessible primitive or icon implementation where needed; exact libraries are intentionally not prescribed. Document choices and license requirements. No runtime backend, CMS, SQL, account system, local-first app database, payment system, analytics/tracking by default, or network-dependent font/CDN required for rendering.

### 6.1 Suggested component boundaries (not rigid file naming)

- Site shell and data-driven navigational model
- Expanded/compact Wordmark
- Desktop masthead and scroll controller
- Mobile menu and compact interior identity
- Stepped boundary / surface geometry
- Theme resolution and route transitions
- Project and portfolio summaries/indexes
- Generic article/detail layout, technical project layout, optional custom Svelte layouts
- Technical note/aside, code block, media/diagram and related-content components
- Footer and contact block

Keep the brand geometry and typography reusable. Avoid a single mega-component or copying layout CSS for each project. Different project pages may opt into a custom composition instead of forcing everything through one template.

## 7. Git-native publishing and content model

New ordinary projects, portfolio entries and articles should be addable by committing Markdown documents and their associated assets, without editing application code or manually maintaining multiple lists. Build-time discovery and rendering, no administrative interface.

Illustrative directory structure:

```text
content/
  projects/
    state/index.md
    imex/index.md
    misc/
  portfolio/
    <entry>/index.md
  blog/
    <article>.md
  pages/
    about.md
    design-philosophy.md
```

Support single Markdown files as well as entry directories containing images/downloads. The actual convention may be simplified, but document it and ensure a slug has one stable canonical route. Resolve relative assets through a consistent build-time mechanism compatible with the Pages base path. Use a validated loader with optional frontmatter and a small set of required fields; derive slug from path unless explicitly supplied.

Example illustrative project metadata (not a statement of actual release):

```yaml
---
title: Im/Ex
slug: imex
summary: A Copado import/export browser extension.
theme: imex
layout: utility
featured: true
publication: published
developmentStatus: preparing-release
availability: not-yet-released
pricing: planned-freeware
sourceAvailability: undecided
---
```

Here “published” means the **website entry** is publicly visible, not that the software is released. Other optional fields may include tags, dates, image/alt, order, project type, external URL, repository, documentation, download or store links, related IDs, author, and draft flags. Portfolio entries can optionally describe problem, individual role/contribution, constraints, process, outcome and evidence; do not force empty sections. Articles may reference projects/portfolio entries using stable IDs so related articles automatically appear on the relevant project page. Major projects can override layout and theme; independent sites can use external links. Use structured content and references rather than a separate database.

Requirements:
- Validate unique slugs, conflicting paths, publication flags, and related references at build time with comprehensible diagnostics.
- Draft entries and draft assets must not appear in generated pages, public listing navigation, search metadata, sitemap or RSS. A public Git repo itself is not private; keep sensitive material outside it.
- Render Markdown with sensible headings, tables, lists, links, images and accessible code formatting. Do not execute arbitrary untrusted Markdown content; use a deliberate, reviewed mechanism for any custom Svelte display components.
- No fictional placeholders in public feeds/indexes. If Blog is empty, its entry route may be available or omit it (document choice); do not expose an empty public Blog tab. Once a published article exists, navigation and listings update automatically.
- Generate sensible per-page title, description and sharing metadata, canonical URLs, sitemap, RSS when articles exist, and accessible fallback/404. A site-wide configuration should hold the eventual canonical origin.
- Keep link labels accurate for item status and hide missing URLs instead of creating dummy links.

## 8. Repository setup and deployment

The owner has initialized `Executive-Functions/executive-functions.github.io` for the organization-level website and will use cloud Codex with direct GitHub access. The default Pages URL is `https://executive-functions.github.io`; the intended custom domain is `https://executivefunctions.io`. Use a root base path for both. Do not create additional repositories or publish anything beyond the requested scope unless explicitly authorized.

1. Inspect the repository and any owner-provided references, existing instructions or starter content before changes.
2. Scaffold the project and lock dependencies, with a README documenting local development, builds, checks/tests, content authoring, and theming.
3. Generate static routes and assets, including all published dynamic content entries. Choose explicit prerender entries/routing where required. Do not depend on server-only functionality or a catch-all SPA rewrite being available on Pages.
4. Configure root-path deployment for the organization Pages URL and the custom domain; keep site origin configurable. All internal URLs, assets, feeds, and metadata must resolve in the applicable deployment context.
5. Add a GitHub Actions workflow that builds, checks and deploys the static output using least necessary permissions; deployment should be gated appropriately to the owner's chosen branch/Pages settings. Do not store credentials in code.
6. Provide documented setup steps for enabling GitHub Pages and selecting the workflow. Verify the built output locally and, after authorized deployment, validate the actual Pages site.
7. Commit no unreviewed historical card PDFs containing personal contact details, private development materials, secrets or private project drafts to a public repository. Keep originals private unless the owner explicitly approves their publication. Use only necessary production assets. Do not include a public address or phone without current confirmation.

## 9. Reference assets and review hierarchy

Provide these existing user-owned references to Codex via an appropriate approved route (e.g. private Codex task attachments, or a private design-reference directory not deployed). They are in ChatGPT's saved files; they are not automatically present in a new GitHub repository.

| Reference | Original saved filename | Purpose |
|---|---|---|
| Business card PDF (front and back) | Untitled (1).pdf | Authoritative geometry, composition, palette usage, tagline, card fonts |
| Typemark specimen | Untitled.pdf | Mathematical notation and alternate serif treatment |
| Palette PDF | Exec.ƒ(x)s Color Pallete.pdf | Exact studio colors |
| Im/Ex icon (higher-resolution supplied artwork) | Untitled (1).png | Actual extension icon and color reference |
| Im/Ex small icon (optional) | ImEx_icon_48.png | Original 48px icon for reference |

Reference assets are to be supplied separately by the owner; they are not included in this repository.

Priority: explicit owner decisions in this specification > original brand assets for fidelity > provisional suggestions > ordinary implementation discretion. Where a decision remains open, take the stated provisional approach and make it easily changeable. Ask before making material departures. Do not invent missing source assets or facts. Earlier mockups served as studies; the final desktop motion mechanism is translation, not polygon morphing.

## 10. Build sequence and acceptance criteria

### Phase A — Foundation
- Establish repository, project structure, shared tokens, routing, content discovery and static build.
- Implement reusable masthead/wordmark and geometry component.
- Demonstrate a new Markdown entry builds at its canonical URL without layout-code changes.

### Phase B — Visual vertical slice
- Build Home, the contracted header in internal pages, footer, static hybrid mobile and floating menu.
- Build State and Im/Ex themed pages with approved identity; projects menu/index, portfolio template, About and conditional blog infrastructure.
- Use real approved content and assets where supplied; no fake results, dummy public links, made-up project claims or personal data copied from an old card. Missing work samples can be added later, without blocking the foundation.

### Phase C — Verification and polish
- Inspect at representative wide desktop, tablet and narrow mobile sizes; verify type, spacing and role of geometry. Review screenshots at expanded, intermediate and fully contracted desktop states; check clean clipping, no stray offscreen planes, stable header and accessible nav.
- Check theme navigation for studio → State → Im/Ex → studio and direct loading/back-forward behavior, including no flashes or wrong colors. Verify no desktop scroll effects forced on mobile, and floating menu remains accessible.
- Verify keyboard navigation, visible focus, headings, contrast, alt text, reduced motion, touch usability and layout without horizontal overflow. Target WCAG 2.2 AA for core experiences; do not claim compliance without evidence.
- Build, lint/check and relevant automated tests pass; explicitly test draft exclusion, duplicate slug detection, relation discovery, conditional Blog nav and base path asset/routing behavior.
- Confirm core content is available in prerendered HTML, necessary static files and routes exist, no runtime server is required, and no console errors or broken internal links in normal navigation.
- Review against the original card and final design decisions before calling the work complete. Record any departures, residual issues, implementation choices, and next steps in the handoff summary.

### Owner review / deferred decisions

- Final typography choice: Noto Sans versus the alternate Noto Serif specimen for the studio masthead; provisional Noto Sans selected for the implementation.
- Exact accent sampled from the Im/Ex source icon and remaining complementary shades; current values are working targets.
- Specific public project/portfolio copy, documentation, screenshots, repository URLs, and release evidence must be supplied/approved; only confirmed facts are ready.
- Confirm public contact details, links and site URL; configure GitHub repository/Pages settings; do not infer the old card is current.
- Final compositions, sizes, durations, breakpoints and minor styling should be refined with the owner from working previews, using Open Props scales rather than arbitrary choices. Do not demand a new specification revision for ordinary refinements.
- Source availability decision and publisher submission for Im/Ex remain separate work; Synergy and Presage visual identities and launch dates are out of scope.
- Public promotion/LinkedIn posts are not part of this task. Owner intends to wait until the body of work is better established.

**Definition of done:** A polished, static, repository-managed website demonstrating three distinct but coherent design languages, with a faithful desktop business-card-to-header transition, a usable static hybrid mobile experience, genuine project/portfolio content infrastructure, and a documented repeatable build/deployment process. Extending the catalog should not require rebuilding the design system.
