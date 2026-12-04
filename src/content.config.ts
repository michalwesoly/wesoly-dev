import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Blog posts: src/content/blog/*.md
// Files starting with "_" (like _template.md) are ignored.
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/[^_]*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Projects: src/content/projects/*.md
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/[^_]*.md" }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    status: z.enum(["live", "in-progress", "planned"]),
    featured: z.boolean().default(false),
    // Optional tech line shown at the bottom of the card, e.g. ["Astro", "TypeScript"].
    stack: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, projects };
