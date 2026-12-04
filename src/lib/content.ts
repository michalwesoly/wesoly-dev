import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;
export type Project = CollectionEntry<"projects">;

/**
 * Blog posts, newest first.
 * Drafts (draft: true) show up in `npm run dev` so you can preview them,
 * but are left out of the real build.
 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

const STATUS_ORDER = { live: 0, "in-progress": 1, planned: 2 } as const;

/** Projects: featured first, then live, in progress, planned; then by name. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection("projects");
  return projects.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      STATUS_ORDER[a.data.status] - STATUS_ORDER[b.data.status] ||
      a.data.name.localeCompare(b.data.name),
  );
}

export const STATUS_LABEL = {
  live: "Live",
  "in-progress": "In progress",
  planned: "Planned",
} as const;

/** 2026-12-15 */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Rough reading time at ~220 words per minute. */
export function readingTime(markdown: string | undefined): string {
  const words = (markdown ?? "").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
