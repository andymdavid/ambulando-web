import { defineConfig } from "astro/config";

export default defineConfig({
  server: { port: 4380 },
  devToolbar: { enabled: false },
  // Loops was "Workflows and automation" at /product/workflows (renamed Dec 2026).
  // Solutions became Individuals and Teams (Dec 2026): Small teams is now Teams.
  redirects: { "/product/workflows": "/product/loops", "/solutions/small-teams": "/solutions/teams" },
});
