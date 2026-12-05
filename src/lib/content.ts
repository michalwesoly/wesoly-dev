import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;
export type Project = CollectionEntry<"projects">;

/** Stops the build if two entries share an ID (e.g. two files with LOG-002). */
function assertUniqueIds(entries: { id: string; data: { id: string } }[], kind: string) {
  const seen = new Map<string, string>();
  for (const entry of entries) {
    const other = seen.get(entry.data.id);
    if (other) {
      throw new Error(`Two ${kind} use the ID ${entry.data.id}: "${other}" and "${entry.id}".`);
    }
    seen.set(entry.data.id, entry.id);
  }
}

/**
 * Blog posts: published ones newest first, then drafts.
 * Drafts (draft: true) show up in `npm run dev` so you can preview them,
 * but are left out of the real build.
 */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection("posts");
  assertUniqueIds(all, "posts");
  // "related: PRJ-0X" must point at a project that exists.
  const projectIds = new Set((await getCollection("projects")).map((p) => p.data.id));
  for (const { id, data } of all) {
    if (data.related && !projectIds.has(data.related)) {
      throw new Error(`Post "${id}" has related: ${data.related}, but no project has that ID.`);
    }
  }
  return all
    .filter(({ data }) => (import.meta.env.PROD ? !data.draft : true))
    .sort((a, b) => {
      // Published posts first, newest first; then drafts in ID order (dev only).
      const ta = a.data.draft ? null : a.data.date!.valueOf();
      const tb = b.data.draft ? null : b.data.date!.valueOf();
      if (ta !== null && tb !== null) return tb - ta || b.data.id.localeCompare(a.data.id);
      if (ta !== null) return -1;
      if (tb !== null) return 1;
      return a.data.id.localeCompare(b.data.id);
    });
}

/** Projects in their `order` (1 first), then by ID. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection("projects");
  assertUniqueIds(all, "projects");
  return all.sort((a, b) => a.data.order - b.data.order || a.data.id.localeCompare(b.data.id));
}

export async function getProjectById(id: string | undefined): Promise<Project | undefined> {
  if (!id) return undefined;
  return (await getProjects()).find((p) => p.data.id === id);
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

/** Reading time in minutes at ~220 words per minute, from the post's Markdown. */
export function readingMinutes(markdown: string | undefined): number {
  const text = (markdown ?? "")
    .replace(/```[\s\S]*?```/g, " ") // code blocks are skimmed, not read
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " "); // MDX comments
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** "7 min read" */
export function readingTime(markdown: string | undefined): string {
  return `${readingMinutes(markdown)} min read`;
}
