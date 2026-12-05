# wesoly.dev redesign — handoff for Claude Code

Rebuild the existing Astro site in the "Field Notes" design. This folder holds
everything needed:

```
HANDOFF.md            ← this brief (read first)
DIAGRAMS.md           ← diagram style guide (read before any diagram work)
diagrams/fig-01.svg   ← reference diagram, uses --wd-* variables
mockups/*.html        ← the approved design: Main, Project, Post, Contact,
                        each in light and -dark. Open them in a browser.
```

Copy `DIAGRAMS.md` to the repo root, `fig-01.svg` to `src/diagrams/`, and the
mockups to `docs/design/` (reference only, never shipped). Add to `CLAUDE.md`:
"Visual reference: docs/design/. For diagrams, follow DIAGRAMS.md."

The mockups are the source of truth for look and copy. Where this brief and a
mockup disagree, ask.

---

## 0. Ground rules

- Keep the current stack: Astro, deployed on Cloudflare Pages. English only.
- Static output. The only client-side JS is the theme toggle.
- No analytics, no contact form, no comments, no newsletter, no emojis.
- Self-host all fonts (Fontsource). No requests to Google Fonts or any CDN.
- Posts and projects stay writable by Michał in Markdown/MDX with frontmatter.
  He is not a front-end developer: adding a post must never require touching
  components or CSS.
- Copy on the mockups is final unless marked `[placeholder]`. Use it verbatim.
- Work on a branch, small commits per milestone (section 11).

## 1. Design tokens

All custom properties use the `--wd-` prefix (unprefixed names like
`--accent` collide with other stylesheets; see DIAGRAMS.md). Define in
`src/styles/tokens.css`; dark values under `:root[data-theme="dark"]`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--wd-bg` | `#F6F3EC` | `#151412` | page background |
| `--wd-surface` | `#EDE8DD` | `#1E1C19` | cards, figures, Now box |
| `--wd-line` | `#DCD5C7` | `#2E2B27` | hairlines, card borders |
| `--wd-line-strong` | `#C9C0AE` | `#4A463F` | pills, dashed placeholders |
| `--wd-text` | `#1E1D1A` | `#ECE7DC` | body text, strong rules |
| `--wd-text-2` | `#3A3833` | `#CBC5B8` | secondary paragraphs |
| `--wd-text-muted` | `#5A564E` | `#ADA79B` | summaries, sub-lines |
| `--wd-text-faint` | `#6E6A61` | `#958F83` | mono labels, dates |
| `--wd-accent` | `#1D6B66` | `#6CC2B8` | teal: links, IDs, § numbers |
| `--wd-accent-hover` | `#14504C` | `#9AD6CE` | link hover |
| `--wd-accent-tint` | `#E1EDEA` | `#1A2C29` | log boxes, DMARC step |
| `--wd-accent-line` | `#A9CFC9` | `#2F5A55` | borders on tinted teal |
| `--wd-selection` | `#CFE6E2` | `#23504B` | `::selection` |
| `--wd-signal` | `#B3261E` | `#F08A7C` | red, see rule below |
| `--wd-signal-tint` | `#F8E4E0` | `#33201C` | warning callout, HIGH badge |
| `--wd-signal-line` | `#E2B2A9` | `#6B3A33` | borders on tinted red |
| `--wd-code-bg` | `#1E1D1A` | `#0E0D0C` | code blocks (dark in both modes) |

Code block text: `#ECE7DC`, comments `#958F83`, keys `#6CC2B8`,
highlighted values `#F08A7C`, frame header text `#ADA79B`.

**Red rule:** red only marks attacker-controlled input, attack paths, impact,
HIGH severity and warnings. Never decoration, never links.

## 2. Typography and layout

- Fonts: Source Serif 4 (headings, ledes, display), Inter (body, UI),
  JetBrains Mono (labels, IDs, metadata, code). Use the variable Fontsource
  packages, `font-display: swap`, preload the two most used files.
- `--wd-font-serif`, `--wd-font-sans`, `--wd-font-mono` tokens.
- Body: Inter 17px / 1.65. Post body: 18px / 1.7.
- h1: serif 500, 52–54px, line-height 1.1, letter-spacing -0.02em.
- h2: serif 500, 30–34px, preceded by a mono `§ 0X` (13px, accent).
- Mono labels: 11–13px, uppercase, letter-spacing 0.04–0.08em, `--wd-text-faint`.
- Container: max-width 1080px, 32px side padding. Article column 720px;
  figures in posts may break out to 900px.
- Section rhythm: 72px top/bottom padding, separated by 1px `--wd-line`.
- Radius: 10px cards/figures, 8px boxes, 6px small items, 999px pills.
- Use a fluid type scale (`clamp()`) so h1 is ~36px on a 390px screen.

## 3. Theme toggle

- `data-theme="light|dark"` on `<html>`. Default from
  `prefers-color-scheme`; the user's choice is saved in `localStorage`.
- Small inline script in `<head>` sets the attribute before first paint
  (no flash). Wrap `localStorage` in try/catch.
- Button in the header: 44×44 round, 1px `--wd-line` border, moon icon in
  light mode, sun icon in dark. `aria-label` "Switch to dark mode" /
  "Switch to light mode". Inline stroke SVG icons, no icon library.

## 4. Shared components

- **Header:** "Michał Wesoły" (serif 22px 600) + "wesoly.dev" (mono 12px faint),
  links home. Nav: `01 Writing` → `/blog/`, `02 Projects` → `/projects/`,
  `03 Contact` → `/contact/`, then the theme toggle. Numbers in mono faint;
  the current section gets `aria-current="page"`, an accent number and a 1px
  underline. Wraps on small screens; 44px tap targets.
- **Footer:** `© {current year} MICHAŁ WESOŁY` (mono 12px) left; right:
  email, GitHub ↗, LinkedIn ↗, RSS.
- **SectionHeading:** `§ 0X` + serif h2 + optional right-aligned link ("All posts →").
- **StatusDot:** `in-progress` filled teal, `planned` hollow faint ring,
  `live` filled text colour. Always with a text label.
- **MetaGrid:** bordered grid of mono label/value cells (project page).
- **Figure:** `<figure>` on `--wd-surface`, caption row
  `FIG. 0X — sentence` left, technique IDs right (mono 12px). Wraps
  diagrams and anything visual. Horizontal scroll inside on narrow screens.
- **Callout:** `note` (teal tint) and `warning` (red tint, triangle icon,
  "NOTE" label as in the post mockup).
- **Badge:** severity pills (`HIGH` red tint, `MEDIUM` neutral outline).

## 5. Pages

### Home `/` (mockups/Main.html)
1. Hero: h1, two paragraphs and the two links exactly as in the mockup.
   h1 ends with "teach me" in italic accent.
2. Now box (right of hero on desktop, below on mobile). Content comes from
   `src/data/now.ts` (array of strings with optional links + a month label)
   so Michał can update it without touching the layout.
3. § 01 Writing: latest 3 posts (published + drafts flagged `DRAFT` only in
   dev; in production show published only). Row: ID + date | title, summary,
   tags | arrow.
4. § 02 Projects: the project with `featured: true` as the large card with
   its mini attack-path strip; others as smaller cards.
5. § 03 Background (anchor `#background`): copy verbatim from the mockup,
   numbered capability list on the right, then Certifications and Tools rows.
   Certifications and tools come from `src/data/profile.ts`.

### Blog index `/blog/` (not mocked)
Same header/footer. Eyebrow `WRITING`, serif h1 "Writing", one-line intro
`[placeholder]`, then every published post as the § 01 row style, grouped by
year with a mono year label. Tag filter not needed yet.

### Post `/blog/[slug]/` (mockups/Post.html)
Back link, eyebrow `LOG-00X · FIELD NOTE`, h1, metadata strip (PUBLISHED,
READ, TAGS, RELATED), lede paragraph (serif 23px) = first paragraph of the
post styled via the layout, then the MDX body. h2s get automatic `01`, `02`…
numbers via CSS counters (no manual numbering in Markdown). Previous/next
links at the bottom (next shows its ID).

### Projects index `/projects/` (not mocked)
Eyebrow `PROJECTS`, h1 "Tools, playbooks and experiments.", the card style
from the home page for every project, ordered by ID.

### Project `/projects/[slug]/` (mockups/Project.html)
Breadcrumb, eyebrow `PRJ-0X · {kind}`, h1, repo link, MetaGrid from
frontmatter, then MDX body. Contents list (left column next to the first
section) is generated from the body's h2s. Sections numbered `§ 01`… automatically.

### Contact `/contact/` (mockups/Contact.html)
Copy verbatim. Email card, then GitHub / LinkedIn / RSS rows. Nothing else.

### Also
- 404 page in the same style: h1 "Nothing here.", link home.
- Redirect the old `/about/` to `/#background` (Cloudflare `_redirects`, 301).
- RSS at `/rss.xml` (`@astrojs/rss`), sitemap (`@astrojs/sitemap`).
- Per-page `<title>` and meta description, Open Graph tags.

## 6. Content collections

Use Astro content collections with a Zod schema (`src/content.config.ts`).

**posts** (`src/content/posts/*.mdx`)
```yaml
id: LOG-001                 # required, unique, shown everywhere
title: "…"
description: "…"            # one sentence, used as summary + meta description
date: 2026-12-15
draft: false
tags: [email, dns, hardening]
related: PRJ-03             # optional, project ID
```
Reading time is computed, not written by hand.

**projects** (`src/content/projects/*.mdx`)
```yaml
id: PRJ-01
title: "Incident response playbooks for LLM agents"
repo: llm-ir-playbooks
repoUrl: https://github.com/[username]/llm-ir-playbooks
kind: PLAYBOOK SET
status: in-progress         # in-progress | planned | live
version: v0.1 draft
mappedTo: MITRE ATLAS · ATT&CK
stack: [Markdown, YAML]
licence: "[MIT]"
updated: 2026-12
summary: "…"
featured: true
order: 1
```

Seed with the content shown in the mockups: LOG-001 (body is placeholder
text, keep the brackets), LOG-002 and LOG-003 as drafts, PRJ-01/02/03.

## 7. Markdown / MDX authoring

Goal: everything in the post mockup is writable without HTML.

- `@astrojs/mdx`.
- Code blocks: **Expressive Code** (`astro-expressive-code`) with a custom
  theme from the code colours in section 1. Frame titles
  (```` ```yaml title="playbooks/pb-01.yaml" ````) give the filename header;
  text markers highlight values (the red `p=none`, `severity: high`) in
  `--wd-signal`.
- Callouts with GitHub syntax (`> [!WARNING]`, `> [!NOTE]`), e.g. via
  `rehype-callouts`, styled as the Callout component.
- Tables, blockquotes and inline code styled globally to match the mockup.
- Components available in MDX without imports where possible
  (`Figure`, `Flow`, `Callout`): via an MDX components map in the layout.
- `Flow`: the numbered step row from the post (FIG. 01 there). Props:
  `steps: { n?, label, title, sub, kind?: 'normal'|'observe'|'signal' }[]`.
  Wraps on small screens.
- Write `docs/WRITING.md` for Michał: a one-page cheat sheet with a full
  example post using every feature above.

## 8. Diagrams

Follow `DIAGRAMS.md` exactly. Put `fig-01.svg` on the PRJ-01 page inside
`<Figure>`, inlined (not `<img>`) so `--wd-*` variables apply. The home page
mini strip is a plain HTML/CSS component, not an SVG.

Future workflow: Michał sends a sketch → you recreate it as
`src/diagrams/fig-XX.svg` per DIAGRAMS.md → render and screenshot in both
themes and at 390px before handing back.

## 9. Accessibility and quality bar

- Text contrast ≥ 4.5:1 in both themes (the tokens above pass; re-check any
  new combination). Focus ring: 2px `--wd-accent`, offset 3px.
- Tap targets ≥ 44px. Real `<a>`/`<button>` elements only.
- Every page usable at 390px width, no horizontal page scroll (figures and
  wide tables scroll inside their own box).
- Semantic headings (one h1 per page), `lang="en"`, skip link.
- Lighthouse ≥ 95 on all four categories for Home and a Post.
- No layout shift from fonts (metric-compatible fallbacks or `size-adjust`).
- Keep the existing security headers (`_headers`); fonts are self-hosted so
  CSP needs no font or style CDN.

## 10. Placeholders to leave visible

Do not invent values. Keep these exactly as bracketed text and list them in
your final summary: `[username]` (GitHub, LinkedIn), `[MIT]` licence,
`[ATLAS ID]` for PB-04, `[YEAR]` for Security+, `[reports@wesoly.dev]` DMARC
report address, contact reply time, blog index intro, LOG-001 body text.

## 11. Order of work

Stop after each milestone, run the site, and show screenshots
(light, dark, 390px) before continuing.

1. Tokens, fonts, base styles, theme toggle, header, footer.
2. Content collections + schemas, seed content.
3. Home page.
4. Post layout + MDX features (Expressive Code, callouts, Flow, Figure) + `docs/WRITING.md`.
5. Project layout + FIG. 01, projects index, blog index.
6. Contact, 404, redirects, RSS, sitemap, meta tags.
7. Accessibility + Lighthouse pass, then a final list of placeholders and
   anything that differs from the mockups.

## 12. Ask Michał before

- Changing any copy that isn't a placeholder.
- Adding a dependency not named here.
- Changing URLs of pages that already exist on the live site.
