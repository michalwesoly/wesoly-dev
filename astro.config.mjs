// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import expressiveCode from "astro-expressive-code";
import { satteri } from "@astrojs/markdown-satteri";
import { calloutsPlugin } from "./src/lib/callouts.mjs";
import { expressiveCodeOptions } from "./src/lib/expressive-code.mjs";

// https://astro.build/config
export default defineConfig({
  site: "https://wesoly.dev",
  output: "static",
  integrations: [sitemap(), expressiveCode(expressiveCodeOptions), mdx()],
  build: {
    // Always ship CSS as separate files so the CSP can stay strict (no inline styles).
    inlineStylesheets: "never",
  },
  markdown: {
    // Code blocks are handled by Expressive Code (see src/lib/expressive-code.mjs),
    // which is set up to work without inline styles.
    syntaxHighlight: false,
    // Astro's default Markdown engine, plus "> [!NOTE]" / "> [!WARNING]" callouts.
    processor: satteri({ hastPlugins: [calloutsPlugin()] }),
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Never inline scripts or assets into the HTML (keeps the CSP free of 'unsafe-inline').
      assetsInlineLimit: 0,
    },
  },
});