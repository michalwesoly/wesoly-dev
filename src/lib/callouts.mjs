// Callout boxes from GitHub's Markdown syntax, for Astro's Markdown engine (Sätteri):
//
//   > [!NOTE]
//   > A teal note box.
//
//   > [!WARNING]
//   > A red warning box.
//
// Output (styled in global.css as .callout, shared with the <Callout> MDX component):
//   <aside class="callout callout-warning" aria-label="Warning">
//     <span class="callout-label"><svg …/>NOTE</span>
//     <div class="callout-body">…</div>
//   </aside>

/** Label and icon per type. The design labels the red box "NOTE" too (docs/design/Post.html). */
export const CALLOUTS = {
  note: {
    label: "NOTE",
    aria: "Note",
    // Circle with an "i".
    paths: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 11v5M12 8h.01"],
  },
  warning: {
    label: "NOTE",
    aria: "Warning",
    // Triangle with an "!".
    paths: ["M12 3 2 21h20L12 3z", "M12 10v5M12 18h.01"],
  },
};

const el = (tagName, properties, children = []) => ({ type: "element", tagName, properties, children });

function icon(paths) {
  return el(
    "svg",
    {
      ariaHidden: "true",
      width: "14",
      height: "14",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    paths.map((d) => el("path", { d })),
  );
}

export function calloutsPlugin() {
  return {
    name: "wesoly-callouts",
    element: {
      filter: ["blockquote"],
      visit(node) {
        const children = [...(node.children ?? [])];
        const firstIndex = children.findIndex((c) => c.type === "element");
        const first = children[firstIndex];
        if (!first || first.tagName !== "p") return;

        const lead = first.children?.[0];
        if (!lead || lead.type !== "text") return;
        const match = /^\s*\[!(note|warning)\][ \t]*\r?\n?/i.exec(lead.value);
        if (!match) return;

        const type = match[1].toLowerCase();
        const { label, aria, paths } = CALLOUTS[type];

        // Drop the "[!NOTE]" marker; drop the paragraph if nothing else was in it.
        const rest = lead.value.slice(match[0].length);
        const pChildren = [...(rest ? [{ ...lead, value: rest }] : []), ...first.children.slice(1)];
        const hasContent = pChildren.some((c) => c.type !== "text" || c.value.trim() !== "");
        const body = [
          ...children.slice(0, firstIndex),
          ...(hasContent ? [{ ...first, children: pChildren }] : []),
          ...children.slice(firstIndex + 1),
        ];

        return el("aside", { className: ["callout", `callout-${type}`], ariaLabel: aria }, [
          el("span", { className: ["callout-label"] }, [icon(paths), { type: "text", value: label }]),
          el("div", { className: ["callout-body"] }, body),
        ]);
      },
    },
  };
}
