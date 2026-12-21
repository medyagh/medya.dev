---
name: medya.dev
description: Medya Ghazizadeh's portfolio. Calm, evidence-first, easy to act on.
colors:
  ink: "#0f172a"
  slate-text: "#475569"
  cloud-bg: "#f8fafc"
  paper: "#ffffff"
  hairline: "#e2e8f0"
  signal-blue: "#0369a1"
  signal-blue-deep: "#075985"
  teal-badge: "#0f766e"
  night-card: "#101d30"
  night-glow: "#183a54"
  mist-text: "#b8c9db"
  sky-wash: "#e0f2fe"
  deep-sea: "#0c4a6e"
  sky-focus: "#7dd3fc"
  sky-mist: "#bae6fd"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 4vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-long:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  hairline: "2px"
  control: "8px"
  media: "10px"
  card: "16px"
  banner: "20px"
  feature: "24px"
  pill: "999px"
spacing:
  gutter: "2rem"
  card-padding: "2rem"
  grid-gap: "2rem"
  section: "5rem"
  container: "1100px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.5rem"
  card:
    backgroundColor: "rgba(255, 255, 255, 0.7)"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.banner}"
    padding: "0.25rem 0.75rem"
  badge-tech:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.paper}"
  nav-bar:
    backgroundColor: "rgba(255, 255, 255, 0.7)"
    rounded: "30px"
    height: "60px"
  contact-card:
    backgroundColor: "{colors.night-card}"
    textColor: "{colors.cloud-bg}"
    rounded: "{rounded.feature}"
    padding: "2.5rem"
  contact-button-primary:
    backgroundColor: "{colors.sky-wash}"
    textColor: "{colors.deep-sea}"
    rounded: "{rounded.control}"
    height: "48px"
---

# Design System: medya.dev

## Overview

**Creative North Star: "The Quiet Dossier"**

The site is a well-kept file on a senior engineer: calm, light, and organized so a talent
hunter can check the evidence in seconds. Ink-dark headings on a cool near-white page carry
the weight; a single signal blue marks what is clickable or important. Surfaces are pale,
lightly frosted panels that sit just above a faint dot grid, so the content, not the
chrome, is what you notice.

Density is moderate: generous section spacing (5rem), cards with 2rem of padding, and one
centered 1100px column. Photography (the stage banner and round portrait) is the only
strong image; everything else is type, numbers, and evidence thumbnails. The owner's
binding commitment is **minimal, elegant, and useful**: anything added must help a
talent hunter assess Medya or get in touch.

The one deliberate contrast is the contact card on `/about/`: a deep night-blue panel that
makes the primary action (email, then LinkedIn) the darkest, most focused thing on that page.

**Key Characteristics:**
- Light, cool, single-accent palette (ink, slate, signal blue)
- Inter throughout, bold tight headings, relaxed body text
- Frosted pale panels with soft, low shadows
- Rounded but not bubbly: 8px controls, 16px cards, pill navigation
- Evidence (numbers, photos, links) over decoration

## Colors

A cool slate neutral scale with one blue accent; dark navy appears only on the contact card.

### Primary
- **Signal Blue** (`signal-blue`): links, active nav underline, stat values, tech badges,
  primary-button hover, focus outlines. It marks "this matters" or "you can act here".
  Chosen to pass WCAG AA for small text (5.9:1 on white); don't lighten it.
- **Signal Blue Deep** (`signal-blue-deep`): link hover only.

### Neutral
- **Ink** (`ink`): headings, primary text, primary button fill, default badges.
- **Slate Text** (`slate-text`): body copy, subtitles, meta lines, inactive nav links.
- **Cloud** (`cloud-bg`): page background, under a 1px dot grid every 40px drawn in Hairline.
- **Paper** (`paper`): solid surfaces (mobile menu, text on dark fills).
- **Hairline** (`hairline`): borders, dividers, outline-button stroke, nav count chips, footer rule.
- **Teal Badge** (`teal-badge`): only the "Google Award" category badges on `/achievements/`.

### Contact card (local palette, `/about/` only)
- **Night Card** (`night-card`) with a soft **Night Glow** (`night-glow`) radial gradient toward
  the top right; no border, the shadow carries the elevation. **Mist Text** (`mist-text`) for
  supporting copy (role line, intro, "Also on").
- **Sky Wash** (`sky-wash`) fill with **Deep Sea** (`deep-sea`) text for the email button;
  **Sky Focus** (`sky-focus`) for focus rings and text selection on dark; **Sky Mist**
  (`sky-mist`) for the email address hover and copy feedback.

### Named Rules
**The One Signal Rule.** Signal Blue is the only accent. Don't introduce a second hue for
emphasis; use weight, size, or Ink instead.

**The Night Is for Contact Rule.** The dark navy palette exists to spotlight the primary
action. Don't reuse it as a general dark section style.

## Typography

**Display Font:** Inter (with system-ui, -apple-system, sans-serif)
**Body Font:** Inter Variable, self-hosted via `@fontsource-variable/inter` and preloaded,
with a metric-matched Arial fallback (`Inter Fallback`) so text doesn't shift while it loads

**Character:** One neutral, highly legible family. Hierarchy comes from weight (700 vs
400/500) and size, never from a second typeface.

### Hierarchy
- **Display** (700, `clamp(2.5rem, 5vw, 4rem)`, 1.2, -0.02em): page H1s. Page H1s use the
  Ink-to-Signal-Blue gradient text treatment.
- **Headline** (700, `clamp(2rem, 4vw, 2.5rem)`, 1.2): section H2s.
- **Title** (700, 1.1–1.25rem, 1.2): card and list-item H3s.
- **Body** (400, 1rem, 1.6): default text, Slate Text color.
- **Body Long** (400, 1.05rem, 1.8): blog article prose, max width 760px.
- **Label** (500–600, 0.75–0.9rem): meta lines, badges, nav links, stat labels, link buttons.

### Named Rules
**The One Family Rule.** Inter only. Contrast comes from weight and size.

## Layout

A single centered column (`max-width: 1100px`, 2rem side padding). Pages start below a
floating nav (`--nav-height: 80px`, content padding-top nav height + 4rem). Sections are
separated by 5rem. Card collections use CSS grid: 1 column on mobile, 2 at 768px, 3 at
1024px (achievements/projects); talks use 2 columns from 900px. Blog articles narrow to
760px for comfortable reading.

Breakpoints in use: 480px, 600px, 640px, 768px (primary), 900px, 1024px. Mobile-first
`min-width` queries are the norm.

## Elevation & Depth

Hybrid: frosted translucency plus soft ambient shadows. Panels are 70% white with a 10px
backdrop blur, a faint white border, and a very low shadow; they lift on hover.

### Shadow Vocabulary
- **Panel rest** (`0 4px 30px rgba(0, 0, 0, 0.05)`): default glass panel.
- **Hover lift** (`0 20px 40px rgba(0, 0, 0, 0.1)` with `translateY(-3px to -5px)`): cards and
  list items on hover.
- **Button lift** (`0 10px 20px rgba(0, 0, 0, 0.1)` with `translateY(-2px)`): buttons on hover.
- **Floating menu** (`0 20px 40px rgba(0, 0, 0, 0.15)`): mobile nav dropdown.
- **Dialog** (`0 24px 80px rgba(15, 23, 42, 0.28)`): achievement detail dialog.

### Named Rules
**The Lift on Intent Rule.** Surfaces rest flat and quiet; elevation grows only on hover or
focus. Transitions use `0.3s cubic-bezier(0.4, 0, 0.2, 1)` (0.2s ease for color).

## Shapes

Softly rounded, never sharp and never blob-like. Controls 8px, image frames 10px, cards and
menus 16px, banners 20px, the contact card 24px. Navigation is a full pill (30px on a 60px
bar); avatars are circles with a 4px page-colored ring. Badges and count chips are pills.

## Components

### Buttons
- **Shape:** gently rounded (8px), 600 weight, `0.75rem 1.5rem` padding.
- **Primary:** Ink fill, white text; on hover turns Signal Blue and lifts 2px.
- **Outline:** transparent with a 2px Hairline border and Ink text; hover darkens the border
  to Ink and lifts 2px.
- **Link buttons:** plain Signal Blue text links at 0.85–0.9rem, 600 weight, with ↗ for
  external destinations.

### Cards / Containers
- **Corner Style:** 16px (`glass-panel`).
- **Background:** 70% white, 10px blur, 1px translucent white border.
- **Shadow Strategy:** Panel rest, Hover lift (see Elevation).
- **Internal Padding:** 2rem (1.5rem on list items and video info).
- Evidence images inside cards use 10px corners and open full size on click.

### Chips / Badges
- **Style:** pill (20px), 0.75rem, 600 weight; Ink fill by default, Signal Blue for tech.
- **Nav count:** small Hairline pill with tabular numerals; turns red (`#b91c1c`) for unseen
  items.

### Navigation
- Floating frosted pill, 60px tall, fixed 1rem from the top, max width 1100px.
- Links: Slate Text, 500 weight, 0.95rem; hover/active switch to Ink; active link has a 2px
  Signal Blue underline.
- Mobile (≤768px): hamburger opens a solid white dropdown card (16px corners, floating
  shadow) with full-width 10px-rounded rows.

### Contact Card (signature)
The `/about/` card is the one dark surface: Night Card fill with a radial glow, 24px
corners, 2.5rem padding, no border. Top to bottom: avatar with name and role line; the
"Say hello." heading and one intro line; the email address set large (up to 1.75rem); a Sky
Wash **Email me** button with a ghost **Copy email** button; a full-width ghost **Connect on
LinkedIn** button (the second primary route); then, below a hairline, a quiet "Also on"
line with Twitter and GitHub as text links. Two primary routes, never more.

### Footer
- One quiet row on every page above a Hairline rule: "© year Medya Ghazizadeh" on the left;
  Contact, LinkedIn, GitHub, RSS, and Cookie settings on the right (0.875rem, Slate Text,
  hover to Ink). It keeps the two primary actions (contact, LinkedIn) one tap away everywhere.

### Video Facade (talks)
YouTube talks show a 16:9 thumbnail with a dark rounded play badge (68×48, turns red on
hover/focus); the player loads only on click.

## Do's and Don'ts

### Do:
- **Do** keep Signal Blue the only accent and use it for actions and key numbers.
- **Do** use the shared `.glass-panel`, `.btn-primary` / `.btn-outline`, and `.container`
  primitives before writing new ones.
- **Do** keep hover feedback to the existing lift-and-shadow (≤5px, 0.3s easing).
- **Do** respect `prefers-reduced-motion`, as the contact page already does.
- **Do** keep text contrast at WCAG AA (4.5:1 for body-size text), including links and badges.
- **Do** keep photography real and evidential (stage, awards, portraits), served as
  `-small.webp` thumbnails with full-size on click.

### Don't:
- **Don't** add a second typeface or a second accent hue.
- **Don't** spread gradient text beyond page H1s; it's an incumbent signature, not a
  general emphasis tool.
- **Don't** reuse the night-blue contact palette for other sections.
- **Don't** add decoration (extra glows, illustrations, animated backgrounds) that doesn't
  help a talent hunter assess Medya or get in touch. The brief is minimal, elegant, useful.
