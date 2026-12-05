import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// The checks below run on every build: a typo in a post's frontmatter stops the
// build with a message naming the file and field, instead of breaking a page.
// Files starting with "_" (like _template.mdx) are never published.

// Blog posts: src/content/posts/*.mdx. The file name becomes the URL:
// my-post.mdx -> /blog/my-post/
const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "**/[^_]*.mdx" }),
  schema: z
    .object({
      // Shown everywhere, e.g. LOG-001. Must be unique.
      id: z.string().regex(/^LOG-\d{3}$/, "Use the form LOG-001"),
      title: z.string(),
      // One sentence: the summary in post lists and the meta description.
      description: z.string(),
      // Publication date. Drafts may leave it out until they are published.
      date: z.coerce.date().optional(),
      draft: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      // Optional ID of a related project, e.g. PRJ-03.
      related: z
        .string()
        .regex(/^PRJ-\d{2}$/, "Use the form PRJ-01")
        .optional(),
    })
    .refine((post) => post.draft || post.date, {
      message: "A published post (draft: false) needs a date",
      path: ["date"],
    }),
});

// Projects: src/content/projects/*.mdx -> /projects/<file name>/
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/[^_]*.mdx" }),
  schema: z.object({
    // Shown everywhere, e.g. PRJ-01. Must be unique.
    id: z.string().regex(/^PRJ-\d{2}$/, "Use the form PRJ-01"),
    title: z.string(),
    // Repository name, shown in mono on cards, e.g. llm-ir-playbooks.
    repo: z.string(),
    repoUrl: z.string().url().optional(),
    // Kind of project, shown in capitals, e.g. PLAYBOOK SET.
    kind: z.string().optional(),
    status: z.enum(["in-progress", "planned", "live"]),
    version: z.string().optional(),
    mappedTo: z.string().optional(),
    stack: z.array(z.string()).default([]),
    licence: z.string().optional(),
    // Year and month of the last update, e.g. 2026-12.
    updated: z
      .string()
      .regex(/^\d{4}-\d{2}$/, "Use the form 2026-12")
      .optional(),
    summary: z.string(),
    // Short labels on the project card. Leave out to use the stack.
    cardLabels: z.array(z.string()).optional(),
    // Optional mini attack path on the large home-page card (featured project only).
    // kind: normal | key (the component it is about) | attacker | impact
    path: z
      .object({
        steps: z.array(
          z.object({
            label: z.string(),
            kind: z.enum(["normal", "key", "attacker", "impact"]).default("normal"),
          }),
        ),
        caption: z.string(),
      })
      .optional(),
    // The featured project is the large card on the home page (only one).
    featured: z.boolean().default(false),
    // Order on the home page and projects page (1 first).
    order: z.number().int(),
  }),
});

export const collections = { posts, projects };
