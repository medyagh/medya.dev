---
name: new-post
description: Create or publish a blog post on medya.dev. Use when the user wants to write, draft, add, or publish a blog post or article, or turn notes, a talk, or a social post into one.
argument-hint: "[topic, notes, or path to a draft]"
---

# New blog post

Posts live in `src/content/blog/<slug>.md` and render at `/blog/<slug>/`. The schema is in
`src/content.config.ts`. Read `PRODUCT.md` first: the main reader is a talent hunter
evaluating Medya for Senior Staff / Principal / Uber TL roles.

## 1. Gather

Ask only for what's missing:

- Topic and the main point. Use the user's own notes or text whenever they give them.
  Edit for clarity and fix typos, but keep Medya's voice. Don't pad.
- Publish now or save as a draft? **Default: draft.**
- A share image, if they have one.

Never invent facts, numbers, quotes, dates, or names. If the post needs a figure the user
hasn't given, leave a visible `TODO(Medya): …` and list it at the end.

## 2. Write the file

Slug: short, lowercase, hyphenated, no date (e.g. `kubecon-na-2026-recap`). Check that
`src/content/blog/<slug>.md` doesn't already exist.

```markdown
---
title: "Plain, specific title (aim for under 60 characters)"
description: "One or two sentences, 120–160 characters, saying what the reader gets."
pubDate: YYYY-MM-DD
draft: true
image: "/blog/<slug>/cover.jpg"   # optional
imageAlt: "What the image shows"  # required when image is set
---

# Same title as frontmatter

Body…
```

- Exactly one `#` heading (the title); use `##` for sections.
- `pubDate` is today's date unless the user gives one. Add `updatedDate` only when editing
  an already-published post in a meaningful way.
- Links to other pages on the site use trailing slashes (`/talks/`). External links use
  descriptive text, not "here".
- Images and videos go in `public/blog/<slug>/`. Make a `-small.webp` for anything shown
  inline (`cwebp -q 80 in.png -o in-small.webp`, resize with `magick` if it's wider than
  1600px). Give every image `alt` text. For video, follow the `<figure><video preload="none" poster=…>`
  pattern in `thanksgiving-behind-minikube-emojis.md`.
- Share image: about 1200×630. Without `image`, the post uses `public/og-card.jpg`.

## 3. Verify

1. `npm run build && npm run check:seo`.
2. Drafts are excluded from production builds, so a draft won't appear in `dist/`. To
   look at it, start the dev server (`astro dev --background`) and open
   `http://localhost:4321/blog/<slug>/`.
3. When publishing (`draft: false`), confirm `/blog/<slug>/` is in `dist/sitemap-0.xml`
   and in `dist/rss.xml`, and that the page has one canonical URL ending in `/`.

## 4. Report

Give the file path, draft or published, any `TODO(Medya)` items, and the local preview
URL. Don't commit or push unless asked: pushing to `main` publishes the site.
