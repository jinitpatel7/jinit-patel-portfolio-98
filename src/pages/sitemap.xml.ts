import type { APIRoute } from "astro";
import { projects } from "@/data/projects";
import { nav, site } from "@/data/site";

export const GET: APIRoute = () => {
  const paths = [...nav.map(({ href }) => (href === "/" ? "" : href)), ...projects.map(({ id }) => `/projects/${id}`)];
  const urls = paths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
