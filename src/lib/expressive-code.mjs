// Code block setup (Expressive Code) for the Field Notes design.
//
// Code blocks are dark in both themes. Colours come from docs/design/HANDOFF.md:
// text #ECE7DC, comments #958F83, keys #6CC2B8, marked values #F08A7C.
//
// Strict CSP: Expressive Code normally colours each word with an inline
// style attribute (style="--0:#6cc2b8"), which our Content-Security-Policy blocks.
// The `cspSafeColours` plugin below swaps those for CSS classes (.ec-key,
// .ec-comment) defined in global.css, so the CSP stays unchanged.

import { ExpressiveCodeTheme } from "astro-expressive-code";

const TEXT = "#ece7dc";
const COMMENT = "#958f83";
const KEY = "#6cc2b8";

const theme = new ExpressiveCodeTheme({
  name: "wesoly-field-notes",
  type: "dark",
  colors: {
    "editor.background": "#1e1d1a",
    "editor.foreground": TEXT,
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: COMMENT },
    },
    {
      // Keys: YAML/TOML keys, JSON property names, HTML/XML tags.
      scope: ["entity.name.tag", "support.type.property-name", "variable.other.key"],
      settings: { foreground: KEY },
    },
  ],
});

/** Colour (lowercase) -> class. Anything else falls back to the normal text colour. */
const COLOUR_CLASS = { [COMMENT]: "ec-comment", [KEY]: "ec-key" };

function walk(node, visit) {
  visit(node);
  for (const child of node.children ?? []) walk(child, visit);
}

/** Replaces inline colour styles with classes, and adds the language label to the header. */
function cspSafeColours() {
  return {
    name: "wesoly-csp-safe-colours",
    hooks: {
      postprocessRenderedBlock({ codeBlock, renderData }) {
        walk(renderData.blockAst, (node) => {
          if (node.type !== "element") return;
          const style = node.properties?.style;
          if (typeof style === "string") {
            const colour = /--0:\s*(#[0-9a-f]{6})/i.exec(style)?.[1]?.toLowerCase();
            delete node.properties.style;
            const cls = colour && COLOUR_CLASS[colour];
            if (cls) {
              const existing = node.properties.className ?? [];
              node.properties.className = [...[existing].flat(), cls];
            }
          }
          // Let keyboard users scroll long lines sideways.
          if (node.tagName === "pre") {
            node.properties = { ...node.properties, tabIndex: 0 };
          }
          // Language on the right of the title bar ("YAML", "TXT").
          if (node.tagName === "figcaption" && codeBlock.language) {
            node.children.push({
              type: "element",
              tagName: "span",
              properties: { className: ["ec-lang"] },
              children: [{ type: "text", value: codeBlock.language.toUpperCase() }],
            });
          }
        });
      },
    },
  };
}

/** @type {import("astro-expressive-code").AstroExpressiveCodeOptions} */
export const expressiveCodeOptions = {
  themes: [theme],
  // Keep the exact colours from the design instead of auto-adjusting contrast.
  minSyntaxHighlightingColorContrast: 0,
  useDarkModeMediaQuery: false,
  plugins: [cspSafeColours()],
  defaultProps: { frame: "code" },
  styleOverrides: {
    borderRadius: "10px",
    borderColor: "var(--wd-code-bg)",
    codeBackground: "var(--wd-code-bg)",
    codeForeground: TEXT,
    codeFontFamily: "var(--wd-font-mono)",
    codeFontSize: "13.5px",
    codeLineHeight: "1.7",
    codePaddingBlock: "20px",
    codePaddingInline: "20px",
    uiFontFamily: "var(--wd-font-mono)",
    uiFontSize: "12px",
    focusBorder: "var(--wd-accent)",
    scrollbarThumbColor: "#4a463f",
    scrollbarThumbHoverColor: "#6e6a61",
    // Text markers: mark="…" turns a value red, ins="…" teal. No background boxes.
    textMarkers: {
      markBackground: "transparent",
      markBorderColor: "transparent",
      insBackground: "transparent",
      insBorderColor: "transparent",
      delBackground: "transparent",
      delBorderColor: "transparent",
    },
    frames: {
      shadowColor: "transparent",
      frameBoxShadowCssValue: "none",
      editorBackground: "var(--wd-code-bg)",
      editorActiveTabBackground: "var(--wd-code-bg)",
      editorActiveTabForeground: "#ada79b",
      editorActiveTabBorderColor: "transparent",
      editorActiveTabIndicatorTopColor: "transparent",
      editorActiveTabIndicatorBottomColor: "transparent",
      editorTabBarBackground: "var(--wd-code-bg)",
      editorTabBarBorderBottomColor: "#3a3733",
      editorTabBarBorderColor: "transparent",
      terminalBackground: "var(--wd-code-bg)",
      terminalTitlebarBackground: "var(--wd-code-bg)",
      terminalTitlebarForeground: "#ada79b",
      terminalTitlebarBorderBottomColor: "#3a3733",
      terminalTitlebarDotsOpacity: "0",
      inlineButtonForeground: "#ada79b",
      inlineButtonBorder: "#4a463f",
      tooltipSuccessBackground: "#2f5a55",
    },
  },
};
