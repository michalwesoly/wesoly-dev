# wesoly.dev

Personal site of Michał Wesoły: bio, projects and a blog. Built with [Astro](https://astro.build) and Tailwind CSS, hosted on Cloudflare Pages. Fully static: no server code, no trackers, no external fonts or scripts.

## Run it locally

```powershell
npm install
npm run dev      # preview at http://localhost:4321 (drafts are shown here)
npm run build    # production build into dist/ (drafts are left out)
```

## Write a blog post

1. Copy `src/content/blog/_template.md` and rename it. The file name becomes the URL: `my-post.md` is published at `/blog/my-post/`.
2. Fill in `title`, `description`, `pubDate` (YYYY-MM-DD) and `tags`.
3. Write the post in Markdown below the `---` line.
4. Keep `draft: true` while writing: you can see it in `npm run dev`, but it is not published. Set `draft: false` to publish.

New posts appear automatically on the home page (latest three), on `/blog` and in the RSS feed at `/rss.xml`.

## Add a project

Copy `src/content/projects/_template.md`, rename it and fill in the fields. `featured: true` shows it on the home page (the first two). The tag filter on `/projects` appears once there are more than two projects.

## Site settings

`src/config.ts` holds the email, GitHub, LinkedIn and optional PGP details used across the site. Empty values are hidden.

## Security

- `public/_headers`: Content-Security-Policy, HSTS and other response headers, applied by Cloudflare Pages.
- `public/.well-known/security.txt`: security contact. **Renew the `Expires` date every year.**
