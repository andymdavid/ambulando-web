// Lists published pages only; shells stay out until their `published` flag is set in data/routes.ts.
// Absolute URLs need `site` in astro.config.mjs; until it's set, the request's origin stands in.
import type { APIRoute } from "astro";
import { routes } from "../data/routes";

export const GET: APIRoute = ({ site, url }) => {
  const base = (site ?? url).origin;
  const urls = routes
    .filter((r) => r.published)
    .map((r) => `  <url><loc>${new URL(r.path, base).href}</loc></url>`)
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
