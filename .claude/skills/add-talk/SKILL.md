---
name: add-talk
description: Add or update a conference talk, video, or publication on the medya.dev Talks page. Use when the user mentions a new talk, KubeCon session, recording, slides, podcast, or video to add to the site.
argument-hint: "[talk title, event, or links]"
---

# Add a talk

The Talks page (`src/pages/talks.astro`) reads `src/data/parsed_excel.json` through
`src/data/talks.ts`:

- `"Conferences (Speaker)"`: conference talks. **The first 4 with a `Youtube` link or an
  `Image` become Featured Talks** (with video thumbnails and VideoObject structured
  data); the rest are listed below.
- `"Publications (Blog,Videos)"`: podcasts, articles, and other videos.

## 1. Gather

Ask only for what's missing. Never guess a date, event name, or URL.

| Field | Required | Format |
|---|---|---|
| `Title` | yes | Official session title, as on the schedule |
| `Date` | yes | `"YYYY-MM-DD 00:00:00"` (session date; use the 1st of the month if only the month is known, and say so) |
| `Conference` | yes | `"<Event> <Region> <Year> (<City>, <State/Country>)"`, e.g. `"KubeCon NA 2026 (Salt Lake City, Utah)"` |
| `Youtube` | if recorded | any YouTube URL (`watch?v=`, `youtu.be/`, or `embed/`) |
| `Talk Link` | recommended | the session's schedule page |
| `Conf Link` | optional | the event's schedule home |
| `Slides` | optional | public slides URL |
| `Image` / `ImageThumbnail` | optional | `/`-prefixed paths in `public/`; used as the thumbnail |

Publications use `Title`, `channel`, `date` (`"YYYY-MM-DD 00:00:00"`), and `Link`.

## 2. Edit the data

- Insert the new object into the array **sorted by `Date`, newest first**. Keep every
  other entry and key exactly as is. Edit the JSON in place; don't reformat the whole file.
- Only include keys that have values. Don't add empty strings.
- If the user supplies a photo or title slide: save the original in `public/` with a
  descriptive kebab-case name (e.g. `kubecon-eu-2027-<topic>.jpg`), make a
  thumbnail named `<same>-small.webp` about 800px wide (`magick in.jpg -resize 800x
  -quality 80 out-small.webp` or `cwebp`), and set `Image` and `ImageThumbnail`.
- Adding a recorded talk can push an older talk out of the 4 featured slots. Tell the user
  which talk dropped out.

## 3. Verify

1. `node -e 'JSON.parse(require("fs").readFileSync("src/data/parsed_excel.json","utf8"))'` (valid JSON).
2. `npm run build && npm run check:seo`. The check confirms the talks page still has
   VideoObject data and no YouTube iframes on page load.
3. In `dist/talks/index.html`, confirm the new title appears and, if it's featured, that
   its `VideoObject` has the right `name`, `uploadDate`, and `embedUrl`.
4. Optionally start `astro dev --background` and check `http://localhost:4321/talks/`.

## 4. Report

Say what was added, whether it's featured, anything that dropped out of the featured
slots, and any field you left out. Don't commit or push unless asked.
