# wesoly.dev

Personal site for Michał Wesoły, a security engineer working in incident response. It is a "business card" site with a short bio, a GitHub project portfolio and a small blog about where cybersecurity meets AI. English only.

The owner is not a front-end developer and builds the site with Claude Code. Explain each change in plain words before making it. Keep changes small: one feature per session and one commit per step.

## Stack

- **Framework:** Astro with static output, built from a clean Astro project to the design below. (AstroPaper was considered and dropped: its extras fought the strict CSP.)
- **Language and styling:** TypeScript and Tailwind CSS v4. Design tokens live in `src/styles/global.css` under `@theme`; site links and email in `src/config.ts`.
- **Hosting:** Cloudflare Pages. Build command `npm run build`, output folder `dist`. Domain wesoly.dev, with www redirecting to the bare domain.
- **Analytics:** Cloudflare Web Analytics only.
- **Dependencies:** Dependabot keeps npm packages updated.

## Hard rules

- The site stays fully static: no server code, Pages Functions or Workers.
- Nothing external loads at runtime: no trackers, external scripts, embeds or Google Fonts. Fonts are self-hosted (use the @fontsource packages).
- Add a new npm dependency only when it is clearly needed, and explain why first.
- No emojis anywhere on the site.
- Never commit secrets or `.env` files.

## Design: editorial minimalism

The `design-reference/` folder has standalone HTML mock-ups: `home.html`, `about.html`, `projects.html`, `blog-post.html` and `contact.html`. Open them in a browser. They are the visual source of truth for layout, spacing and copy, but they are not production code. Rebuild them as Astro components and layouts with Tailwind, and don't copy their inline styles.

### Tokens

| Token | Value | Use |
| --- | --- | --- |
| bg | `#F6F3EC` | Page background (warm paper) |
| surface | `#EDE8DD` | Cards, inline code |
| ink | `#1E1D1A` | Headings, body text, code block background |
| ink-soft | `#3A3833` | Lead paragraphs |
| muted | `#6E6A61` | Dates, meta, captions (passes 4.5:1 on bg) |
| line | `#DCD5C7` | Dividers, card borders |
| line-strong | `#C9C0AE` | Outlined buttons, chips |
| accent | `#A8502E` | Links and small labels; one accent per view. Hover: `#7E3A20` |

Fonts:
- **Serif:** Source Serif 4, for headings, the site name, post titles and lead paragraphs.
- **Sans:** Inter, for body text, navigation and UI.
- **Mono:** JetBrains Mono, for small uppercase labels, dates, tags, code and project names.

Type and layout:
- Body text is 17px with line height 1.65. Blog post body is 18px with line height 1.7.
- Headlines: home h1 56px, page h1 48px, post h1 46px, section h2 30–32px. All serif, weight 500, letter-spacing -0.02em.
- Small labels: mono, 12–13px, uppercase, letter-spacing 0.06–0.08em.
- Container is 1080px max with 32px side padding. Blog post reading column is 680px.
- Use 1px borders instead of shadows, 8px radius on cards and 6px on buttons. No gradients or stock imagery.
- Every page must work at phone width (375px): navigation wraps, grids collapse to one column.

## Pages

| Path | Content |
| --- | --- |
| `/` | Headline, intro, three latest posts, two featured projects, footer |
| `/about` | Bio, portrait (`public/images/portrait-about.webp`, 4:5), focus areas, tools |
| `/projects` | Tag filter, project cards from a content collection |
| `/blog` and `/blog/[slug]` | Post list and post pages from Markdown; RSS at `/rss.xml` |
| `/contact` | Email card (michal@wesoly.dev), GitHub, LinkedIn, RSS, optional PGP block. No contact form. |

### Content collections

- **Blog:** `src/content/blog/*.md`, with frontmatter `title`, `description`, `pubDate`, `tags`, `draft`. Keep a `_template.md` there.
- **Projects:** `src/content/projects/*.md`, with frontmatter `name`, `description`, `tags`, `repo`, `status` (live / in-progress / planned), `featured`.

## Security baseline (required)

- **Headers:** `public/_headers` sets a strict Content-Security-Policy (`default-src 'self'`, no inline scripts if avoidable), `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone and geolocation off) and `X-Frame-Options: DENY`. Allow the Cloudflare Web Analytics beacon in the CSP.
- **security.txt:** `public/.well-known/security.txt` lists contact mailto:michal@wesoly.dev, a yearly `Expires`, and `Preferred-Languages: en, pl`.
- **Targets:** securityheaders.com A+, Lighthouse 95+ on all categories.

## Workflow

- Run `npm run dev` for a local preview and `npm run build` before every commit.
- Work on a branch for each feature. Cloudflare Pages builds a preview URL for each branch.
- Before merging, show the diff for `_headers`, `package.json` and anything security-related.
