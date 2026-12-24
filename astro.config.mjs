import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.jinitpatel.org",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
    assets: "assets",
    inlineStylesheets: "never",
  },
  // Keep every script external so the CSP can forbid inline scripts.
  vite: { build: { assetsInlineLimit: 0 } },
});
