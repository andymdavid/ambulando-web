import { defineConfig } from "astro/config";

export default defineConfig({
  // The production address: the sitemap's absolute URLs come from it.
  site: "https://ambulando.io",
  server: { port: 4380 },
  devToolbar: { enabled: false },
  // Loops was "Workflows and automation" at /product/workflows (renamed Dec 2026).
  // Solutions became Individuals and Teams (Dec 2026): Small teams is now Teams.
  // The Chief of Staff Foundations course is now Working with AI Agents (Dec 2026); this site serves ambulando.io.
  redirects: {
    "/product/workflows": "/product/loops",
    "/solutions/small-teams": "/solutions/teams",
    "/courses": "/learn/workshops",
    "/courses/chief-of-staff-foundations": "/learn/workshops",
    "/courses/chief-of-staff-foundations/enrol": "/learn/workshops/enrol",
  },
});
