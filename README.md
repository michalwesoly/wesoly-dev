# wesoly.dev

Source for [wesoly.dev](https://wesoly.dev), the personal site of Michał Wesoły, a security engineer working in incident response. It has a short bio, a project portfolio and a blog about incident response, detection and the security of AI systems.

## How it's built

- **[Astro](https://astro.build)** with fully static output: no server code.
- **Tailwind CSS** for styling. Fonts are self-hosted (Source Serif 4, Inter, JetBrains Mono).
- **Markdown** content collections for blog posts and projects, with an RSS feed at `/rss.xml`.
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

## Layout

```
src/
  content/posts/      blog posts (MDX), shown at /blog/<file name>/
  content/projects/   projects (MDX), shown at /projects/<file name>/
  pages/              routes
  components/         UI components
  layouts/            page layout
  styles/global.css   design tokens and base styles
public/               static files, _headers, security.txt
```
