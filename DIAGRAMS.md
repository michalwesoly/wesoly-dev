# Diagram style guide — wesoly.dev

Every diagram on the site follows this guide. The reference is
`src/diagrams/fig-01.svg` (FIG. 01, the indirect prompt injection threat model).
When asked to "recreate this in our diagram style", match that file.

## Workflow

1. Michał gives a sketch (photo, Excalidraw export or a text description).
   Keep his structure and labels; fix spacing and alignment, never the meaning.
2. Map every element to the vocabulary below. If something does not fit,
   ask before inventing a new element, then add it to this file.
3. Write the diagram as an SVG in `src/diagrams/fig-XX.svg`, inlined in the
   page (Astro SVG import or `set:html`), never as `<img>`, so the CSS
   variables apply and dark mode works.
4. Wrap it in the `<Figure>` component, which renders the caption.
5. Render the page in light and dark mode and at 390px width, take
   screenshots, and fix overlaps or clipped text before handing back.

## Vocabulary

| Element | Use for | Style (class in fig-01.svg) |
|---|---|---|
| Box | A normal component, tool or system | `bg` fill, 1px `line-strong` stroke, radius 8 (`.box`) |
| Key box | The component the diagram is about (one per diagram) | 1.5px `text` stroke (`.box-key`) |
| Attacker box | Anything attacker-controlled or untrusted | 1.5px dashed `signal` stroke, red text (`.box-attacker`) |
| Impact box | The harmful outcome | `signal-tint` fill, `signal-line` stroke, red text (`.box-impact`) |
| Log box | Telemetry, detection point or evidence source, ID'd D1, D2… | `accent-tint` fill, `accent-line` stroke (`.box-log`) |
| Attack arrow | The path the attack takes | 2px solid `signal`, filled head (`.arrow-attack`) |
| Log arrow | From a component to what it should log | 2px dashed `accent`, filled head (`.arrow-log`) |
| Plain arrow | Normal data or control flow | 2px solid `text-faint`, filled head |
| Trust boundary | Where trust changes | 1.5px dashed `line-strong` line + `TRUST BOUNDARY` label (`.boundary`) |
| Lane label | Names a row: ATTACK PATH, LOG HERE | mono 12px caps, tracking 0.06em, colour of the row |

Rules:
- **Red is rare.** Only attacker-controlled input, the attack path and the
  impact. Never decoration. If everything is red, nothing is.
- **Teal means "observe".** Logs, detections, evidence.
- One key box per diagram, at most.

## Typography

- Box label: sans 14px, weight 600.
- Box sub-line: mono 12px, `text-muted`. Break lines by hand with `<text>` rows; aim for 2 lines max.
- Log text: sans 13px, ID (`D1`) in mono 600 `accent`.
- No text smaller than 11px.

## Layout grid

- Boxes 144 × 88 (log boxes 144 × 72), 52px gaps between boxes in a row,
  60px between rows. Boxes in a row share a centre line.
- Arrows run horizontal or vertical only, from the middle of one edge;
  the tip stops 1px short of the next box.
- Arrowheads are 10 × 10 filled triangles (marker `refX="0"`): the line
  ends where the head starts, 10px before the tip.
- Dashed arrows use `stroke-dasharray: 5 4` with butt caps, and the line
  length is chosen so the pattern ends on a dash (length = 9n + 5, or
  close to it), so the head never floats after a gap.
- 8px margin inside the viewBox. Max width 952 (fits the content column).
- Wider than 5 boxes in a row: wrap into a second row or ask for a
  stacked version for phones.

## Caption

Rendered by `<Figure>` in HTML, not inside the SVG:

`FIG. 0X — What the diagram shows, in one sentence` on the left,
technique IDs (`AML.T0051.001 → T1567`) on the right. Mono 12px.
Numbering restarts per post or project page.

The SVG still carries `<title>` (same as the caption) and a `<desc>` that
describes the diagram in words, for screen readers.

## Colour tokens

All tokens use the `--wd-` prefix. Generic names like `--accent` or
`--text` collide with variables from other stylesheets (themes, libraries,
embedding pages); when a variable exists with an invalid value, the
fallback in `var(--x, #fallback)` is not used and the element loses its
colour. Never use unprefixed names in diagrams.

Define in the global stylesheet; dark values under `[data-theme="dark"]`.

| Token | Light | Dark |
|---|---|---|
| `--wd-bg` | `#F6F3EC` | `#151412` |
| `--wd-surface` (figure background) | `#EDE8DD` | `#1E1C19` |
| `--wd-line` | `#DCD5C7` | `#2E2B27` |
| `--wd-line-strong` | `#C9C0AE` | `#4A463F` |
| `--wd-text` | `#1E1D1A` | `#ECE7DC` |
| `--wd-text-muted` | `#5A564E` | `#ADA79B` |
| `--wd-text-faint` | `#6E6A61` | `#958F83` |
| `--wd-accent` (teal) | `#1D6B66` | `#6CC2B8` |
| `--wd-accent-tint` | `#E1EDEA` | `#1A2C29` |
| `--wd-accent-line` | `#A9CFC9` | `#2F5A55` |
| `--wd-signal` (red) | `#B3261E` | `#F08A7C` |
| `--wd-signal-tint` | `#F8E4E0` | `#33201C` |
| `--wd-signal-line` | `#E2B2A9` | `#6B3A33` |

Fonts: `--wd-font-sans` Inter, `--wd-font-mono` JetBrains Mono, `--wd-font-serif`
Source Serif 4. Self-hosted.

## SVG technical rules

- Colours only via the classes and CSS variables above, with the light
  value as fallback: `fill: var(--wd-signal, #B3261E)`. No hard-coded colours
  in attributes.
- Marker and element IDs are prefixed with the figure (`fig02-head-attack`),
  since several SVGs share one page.
- `role="img"` + `aria-labelledby` pointing at `<title>` and `<desc>`.
- No embedded fonts, images or scripts.

## On the site

- Save the file as `src/diagrams/fig-NN.svg` and use it in an `.mdx` file with
  `<Figure num="NN" caption="…"><Diagram name="fig-NN" /></Figure>`.
- The site's Content-Security-Policy blocks inline `<style>`, so the
  `<style>` block inside the SVG is removed when it is placed on the page.
  The real styles live in `src/styles/diagrams.css`, scoped to `svg.diagram`.
  If a new diagram needs a class that is not there yet, add it to that file
  (keep the `<style>` in the SVG too, so the file still looks right on its own).
- Give the root `<svg>` the class `diagram`.
