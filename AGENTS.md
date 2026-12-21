# medya.dev

Medya Ghazizadeh's personal portfolio: a static Astro site deployed to GitHub Pages at
https://medya.dev. `CLAUDE.md` is a symlink to this file; edit `AGENTS.md` only.

Before changing copy, layout, or styling, read:

- `PRODUCT.md`: who the site is for (talent hunters hiring Senior Staff / Principal /
  Uber TL), what success means (they email Medya or reach out on LinkedIn), the
  "minimal, elegant, useful" commitment, and which claims are still unconfirmed.
- `DESIGN.md`: colors, type, spacing, components, and design rules to stay on-brand.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.
The site runs at http://localhost:4321/.

After `npm install`, `npm update`, or `npm audit fix`, restart the dev server (`astro dev stop`,
then `astro dev --background`). A running server keeps the old packages loaded and can fail
with errors like `Cannot find module 'virtual:astro:logger'`, which break pages that read
content collections (the blog, RSS, llms.txt).

| Task | Command |
|---|---|
| Type-check | `npm run check` (`astro check`; CI runs it before every deploy) |
| Build | `npm run build` (outputs `dist/`, never edit or commit it) |
| SEO checks | `npm run check:seo` (run after a build) |
| Preview the production build | `npx astro preview` |

Node 22 or newer (`engines` in `package.json`; CI uses Node 22).

## Where things live

| What | Where |
|---|---|
| Pages | `src/pages/*.astro`; `about.astro` is the contact page |
| Blog posts | `src/content/blog/*.md`; schema in `src/content.config.ts` |
| Talks, publications, GitHub repos, external and internal awards | `src/data/parsed_excel.json`, read through `src/data/talks.ts`, `projects.ts`, `achievements.ts` |
| Featured achievements (award photos, contributor card) | hand-written in `src/data/achievements.ts` (`featuredAchievements`) |
| Shared shell and metadata | `src/layouts/Layout.astro`, `src/components/Seo.astro`, `Navbar.astro`, `Footer.astro`, `ConsentBanner.astro` |
| Global styles and tokens | `src/styles/global.css` (CSS custom properties) |
| Static assets | `public/` (served from `/`) |
| RSS feed | `src/pages/rss.xml.ts` |
| robots.txt, llms.txt | `src/pages/robots.txt.ts`, `src/pages/llms.txt.ts` |
| SEO runbook | `docs/seo.md` |
| Raw source photos | `matterial/` (gitignored; never reference from the site) |

## Content rules

- **Never invent, round, or "update" claims.** Job titles, employers, years, download
  counts, rankings, contribution counts, and GitHub stars come from the owner. If a
  number looks stale or two pages disagree, ask; the open list is in `PRODUCT.md`.
- Keep achievement `id` / `Id` values unchanged: they are permanent share-link fragments.
  New ones must be unique and URL-safe.
- Blog frontmatter: `title`, `description`, `pubDate` (required); `draft` (default
  false; drafts are not built in production); `updatedDate` (only when the post was
  materially edited); `image` (a `/`-prefixed path under `public/`, ideally about 1200×630)
  with `imageAlt`. Without `image`, the post uses `public/og-card.jpg` as its share image.
- Write for talent hunters first: concrete scope, impact, and evidence links. Don't add
  sections or decoration that don't help them assess Medya or get in touch.

## Code conventions

- Plain Astro and scoped `<style>` blocks with the variables in `global.css`. No Tailwind,
  no UI frameworks, no new runtime dependencies without asking.
- Build internal URLs with `withBase()` from `src/utils/paths.ts`, and always use
  trailing slashes (`/projects/`, not `/projects`). `trailingSlash: 'always'` is set.
- Images: add a page-sized `-small.webp` next to every large photo (the page shows the
  small one and opens the full one on click), and give each image a `width`, `height`,
  meaningful `alt`, and `loading="lazy"` when it's below the fold. `cwebp`, `magick`,
  and `sips` are available locally.
- Embeds load on click, not on page load (see the YouTube facade in `talks.astro`).
- Fonts are self-hosted (`@fontsource-variable/inter`). Don't add Google Fonts or other
  render-blocking third-party CSS.
- Keep text at WCAG AA contrast. Use `--accent-color` for links; don't lighten it.
- Grid tracks use `minmax(0, 1fr)` so long titles can't cause sideways scrolling on phones.
- Analytics (Google Analytics via Partytown, Microsoft Clarity) only run after consent from
  `ConsentBanner.astro`. Don't add trackers or bypass consent.

## Design work

The Impeccable design skill is installed in `.github/skills/impeccable/` and linked
into `.claude/skills/` for Claude Code. Use it for UI work, for example
`/impeccable critique src/pages/index.astro`, `/impeccable audit`, `/impeccable polish`.
It reads `PRODUCT.md` and `DESIGN.md`. After intentional design changes, refresh
`DESIGN.md` with `/impeccable document`. Its design-check hook runs after edits in Claude
Code (machine-local, `.claude/settings.local.json`) and Copilot (`.github/hooks/`).

## Deployment

Pushing to `main` deploys to production through `.github/workflows/astro.yml`, which
builds the site and runs `npm run check:seo`. **Don't commit or push unless asked.**
There is no staging site; verify locally first.

## SEO and sitemap maintenance

The sitemap is generated automatically by `@astrojs/sitemap` in `astro.config.mjs` during `npm run build`. Do not manually edit or commit generated files in `dist/`, or create a second sitemap in `public/`.

When adding, removing, renaming, redirecting, or changing the publication status of a page or blog post:

- Preserve the sitemap integration and update its filter when necessary. Include published, indexable pages; exclude redirect sources, drafts, and pages marked `noindex`. Keep `/awards/` and `/contact/` excluded because they redirect to `/achievements/` and `/about/`.
- Use the shared `Layout.astro` and `Seo.astro` metadata, with an accurate page title and description. Keep canonical URLs and sitemap URLs consistent, including trailing slashes and any configured base path. Derive absolute URLs from Astro's configured `site`; never put localhost or preview URLs in production metadata.
- Run `npm run build`, then inspect `dist/sitemap-index.xml` and every sitemap it references (currently `dist/sitemap-0.xml`). Confirm new public URLs appear, removed or redirected URLs are absent, and the entries match the generated pages' canonical URLs.
- Verify that `dist/robots.txt`, generated by `src/pages/robots.txt.ts`, points to the correct sitemap index. Let ordinary content edits regenerate the sitemap through the normal build; do not invent `lastmod` dates or change URLs merely to signal freshness.

When deployment is part of the requested task, verify that the public sitemap index and its referenced sitemap files return HTTP 200 and valid XML after deployment. Distinguish local build verification from live verification. Routine changes use the existing sitemap URL; do not require manual Search Console submission for every edit.

Search Console's "Page with redirect" entries for `http://medya.dev/`, `/projects` and
`/achievements` (no trailing slash) are expected: those URLs correctly 301 to their
canonical versions. Don't "fix" them in code.

## Definition of done

1. `npm run check`, `npm run build`, and `npm run check:seo` pass.
2. For visual changes, look at the page in the dev server at desktop and mobile widths.
3. For new or changed public URLs, follow the sitemap steps above.
4. Report what you verified locally and what still needs checking after deploy.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
- [Maintaining the sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
