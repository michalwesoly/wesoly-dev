# Writing for wesoly.dev: cheat sheet

Everything on a post page is written in one `.mdx` file. You never need to touch
components or CSS.

## New post in four steps

1. Copy `src/content/posts/_template.mdx` and rename it. The file name becomes the
   URL: `phishing-triage.mdx` → `wesoly.dev/blog/phishing-triage/`.
2. Fill in the frontmatter (the block between the `---` lines). Use the next free
   `LOG-` number.
3. Write the post. Run `npm run dev` and open http://localhost:4321 to preview it.
   Drafts show up there with a `DRAFT` label.
4. To publish: set `draft: false` and a `date`, run `npm run build`, commit.

If something in the frontmatter is wrong, the build stops and names the file and
the field. Common ones: a published post without `date`, two posts with the same
`id`, or `related:` pointing at a project ID that does not exist.

## Frontmatter

```yaml
---
id: LOG-004                 # required, unique: LOG- and three digits
title: "Post title"
description: "One sentence. Shown in lists and as the meta description."
date: 2027-01-20            # required once draft is false
draft: true                 # true = only visible in npm run dev
tags: [incident response, ai security]
related: PRJ-01             # optional: ID of a related project
---
```

Reading time is calculated for you.

## Full example post

Everything below works in any post. Copy what you need.

````mdx
---
id: LOG-004
title: "Triage notes: a phishing kit that checked for sandboxes"
description: "What the kit looked for before showing its login page, and the logs that caught it."
date: 2027-01-20
draft: false
tags: [email security, incident response]
related: PRJ-01
---

This first paragraph is the lede. It is shown larger, in the serif font,
right under the title. Keep it to two or three sentences.

Normal paragraphs follow. **Bold**, _italic_, [a link](https://attack.mitre.org/)
and `inline code` all work.

## What arrived

Headings with two hashes are numbered 01, 02… automatically. Don't number them
yourself. Use three hashes for a smaller sub-heading.

### A sub-heading

- Bullet lists
- work like this

1. Numbered lists
2. too

## The kit

A code block with a file name in its title bar. The language (yaml) is shown on
the right. `mark` turns text red (attacker input, the dangerous value),
`ins` turns it teal (keys, things to look at):

```yaml title="detections/kit-check.yaml" mark="high" ins="source"
id: DET-07
severity: high
detect:
  - source: proxy   # web proxy log
    signal: request to a domain first seen today
```

Markers can also be a pattern between slashes, e.g. `ins=/[\w.]+(?=\s+TXT)/`
marks every word that comes before "TXT".

> [!NOTE]
> A teal note box, for tips and context.

> [!WARNING]
> A red box, for warnings only. Red is reserved for attacks, impact and warnings.

> A plain quote becomes a large pull quote. Use one per post, at most.

| Header                  | Blocks                       |
| ----------------------- | ---------------------------- |
| Content-Security-Policy | Injected scripts             |
| X-Frame-Options         | Clickjacking                 |

The first table column is shown in mono. Wide tables scroll on phones.

## How it works

A numbered figure with a row of steps. `kind` is optional:
`"observe"` = teal (logs, detections), `"signal"` = red (attack, impact).

<Figure num="01" caption="What the kit checked before showing the login page" refs="T1497 · T1566.002">
  <Flow
    label="Phishing kit checks"
    steps={[
      { title: "Link clicked", sub: "from the phishing email" },
      { label: "CHECK", title: "Sandbox?", sub: "user agent and IP range" },
      { label: "LOG", title: "Proxy log", sub: "first request recorded", kind: "observe" },
      { label: "IMPACT", title: "Login page", sub: "credentials posted out", kind: "signal" },
    ]}
  />
</Figure>

Inside a `<Figure>` you can also put an image or a diagram instead of `<Flow>`.

<Callout type="warning">
The component form of a callout, if you need more than one paragraph or a list
inside it.
</Callout>

Images go in `public/images/` and are used like this:

![What the image shows](/images/phishing-kit.webp)
````

### Things to keep in mind

- `<Figure>`, `<Flow>`, `<Callout>`, `<Diagram>`, `<Badge>`, `<Columns>` and
  `<Roadmap>` need no import line.
- In `.mdx`, curly braces `{ }` and a bare `<` in normal text have special meaning.
  Inside code blocks and inline code they are fine. In text, write `&lt;` for `<`.
- Figure numbers (`num="01"`) are written by hand: number them in order per post.
- No emojis anywhere on the site.

## Project pages

A project is one `.mdx` file in `src/content/projects/` (copy `_template.mdx`).
Each `##` heading becomes a numbered section (§ 01, § 02…) and an entry in the
CONTENTS list beside the first section (shown when there are two or more).
The first paragraph of the first section is shown larger, as the lede.

On top of everything a post can use, project pages (and posts) can use:

````mdx
<Figure num="01" caption="Indirect prompt injection through an agent's tools" refs="AML.T0051.001 → T1567">
  <Diagram name="fig-01" />
</Figure>

| ID    | Scenario                    | ATLAS            | Severity            |
| ----- | --------------------------- | ---------------- | ------------------- |
| PB-01 | Prompt injection via a tool | `AML.T0051.001`  | <Badge>HIGH</Badge> |

<Columns>
<div>
Text on the left. Leave an empty line after `<div>` and before `</div>`.
</div>

```yaml title="playbooks/pb-01.yaml"
id: PB-01
```
</Columns>

<Roadmap
  items={[
    { version: "v0.1", text: "First four playbooks", status: "in-progress" },
    { version: "v0.2", text: "Detection queries", status: "planned" },
  ]}
/>
````

- `<Diagram name="fig-01" />` shows `src/diagrams/fig-01.svg`. See `DIAGRAMS.md`.
- `<Badge>HIGH</Badge>` is red; any other word gets a plain outline.
- `<Columns>` puts its first block on the left and the rest on the right; on
  phones they stack.
- `<Roadmap>` status is `live`, `in-progress` or `planned`.
- IDs written as `` `code` `` in a table are shown in mono without the grey box.

## Other things you can edit without touching the layout

| What | File |
| --- | --- |
| The Now box on the home page | `src/data/now.ts` |
| Focus areas, certifications, tools | `src/data/profile.ts` |
| Email, GitHub, LinkedIn links | `src/config.ts` |
| Projects | `src/content/projects/*.mdx` (copy `_template.mdx`) |
| Diagrams | `src/diagrams/`, following `DIAGRAMS.md` |
