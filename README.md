# wesoly.dev

Source for [wesoly.dev](https://wesoly.dev), the personal site of Michał Wesoły, a security engineer working in incident response. It has a short bio, a project portfolio and a blog about incident response, detection and the security of AI systems.

## How it's built

- **[Astro](https://astro.build)** with fully static output: no server code.
- **Tailwind CSS** for styling. Fonts are self-hosted (Source Serif 4, Inter, JetBrains Mono).
- **MDX** content collections for blog posts and projects (Markdown plus a few building blocks: figures, callouts, diagrams), with an RSS feed at `/rss.xml`.
- **[Expressive Code](https://expressive-code.com)** for code blocks, set up so it needs no inline styles.
- **Cloudflare Workers** for hosting, serving the built files as static assets only (no Worker script; see `wrangler.jsonc`), with Cloudflare Web Analytics as the only analytics.

Nothing loads from third parties at runtime: no trackers, embeds, external scripts or web fonts.

## Security

The site is small, but it is set up the way I'd expect any production site to be:

- A strict **Content-Security-Policy** (`default-src 'self'`). The build ships no inline scripts or styles, so the policy needs no `unsafe-inline`.
- **HSTS** with preload, plus `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options`. See [`public/_headers`](public/_headers).
- A **security.txt** at [`/.well-known/security.txt`](public/.well-known/security.txt).
- **Dependabot** keeps dependencies up to date.

Found a security issue? Please email michal@wesoly.dev rather than opening a public issue.

## Running locally

Requires Node.js 22.

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
```

## Writing

- **New post or project:** copy `_template.mdx` in `src/content/posts/` or `src/content/projects/`. [`docs/WRITING.md`](docs/WRITING.md) lists everything a post can use.
- **Drafts:** a post with `draft: true` shows only in `npm run dev`. To publish it, set `draft: false`, give it a `date` and commit.
- **Diagrams:** follow [`DIAGRAMS.md`](DIAGRAMS.md).
- **Design:** the mock-ups and the design brief are in [`docs/design/`](docs/design/).

## Layout

```
src/
  content/posts/        blog posts (MDX), shown at /blog/<file name>/
  content/projects/     projects (MDX), shown at /projects/<file name>/
  data/                 Now box, focus areas, certifications and tools on the home page
  diagrams/             SVG figures used in posts and projects
  pages/                routes
  components/           UI components
  components/mdx/       building blocks you can use in .mdx files
  layouts/              page layout
  lib/                  helpers (content loading, code block and callout setup)
  styles/tokens.css     colours, fonts and sizes, light and dark
  styles/global.css     base styles
  config.ts             site name, email and social links
public/                 static files, _headers, _redirects, security.txt
docs/                   writing guide and design reference
```
