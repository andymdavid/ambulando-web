import { defineConfig } from "astro/config";

export default defineConfig({
  server: { port: 4380 },
  devToolbar: { enabled: false },
  // Loops was "Workflows and automation" at /product/workflows (renamed Dec 2026).
  redirects: { "/product/workflows": "/product/loops" },
});
