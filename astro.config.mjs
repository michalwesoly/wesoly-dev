// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://wesoly.dev",
  output: "static",
  integrations: [sitemap(), mdx()],
  build: {
    // Always ship CSS as separate files so the CSP can stay strict (no inline styles).
    inlineStylesheets: "never",
  },
  markdown: {
    // Syntax highlighting writes inline style attributes, which the strict CSP blocks.
    // Code blocks use the plain dark style from the design instead.
    syntaxHighlight: false,
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Never inline scripts or assets into the HTML (keeps the CSP free of 'unsafe-inline').
      assetsInlineLimit: 0,
    },
  },
});