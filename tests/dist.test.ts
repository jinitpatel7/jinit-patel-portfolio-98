import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { nav, site } from "@/data/site";

const page = (path: string) => readFileSync(`dist${path === "/" ? "/index" : path}.html`, "utf8");
const paths = ["/", ...nav.map(({ href }) => href as string), ...projects.map(({ id }) => `/projects/${id}`)];

describe("built site", () => {
  it.each(paths)("%s has its own metadata, one h1 and a sitemap entry", (path) => {
    const html = page(path);
    const url = site.url + (path === "/" ? "" : path);
    expect(html).toContain(`<link rel="canonical" href="${url}"`);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(readFileSync("dist/sitemap.xml", "utf8")).toContain(`<loc>${url}</loc>`);
    const image = html.match(/property="og:image" content="https:\/\/www\.jinitpatel\.org([^"]+)"/)?.[1];
    expect(existsSync(`dist${image}`)).toBe(true);
  });

  it("uses a different title on every page", () => {
    const titles = paths.map((path) => page(path).match(/<title>(.*?)<\/title>/)?.[1]);
    expect(new Set(titles).size).toBe(paths.length);
  });

  it.each([...paths, "/404"])("%s has no broken internal links and no inline scripts", (path) => {
    const html = page(path);
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
      const found = href === "/" || existsSync(`dist${href}`) || existsSync(`dist${href}.html`);
      expect(found, href).toBe(true);
    }
    // The content security policy blocks inline scripts. JSON-LD is data, not script.
    for (const [tag] of html.matchAll(/<script[^>]*>/g)) expect(tag).toMatch(/src=|ld\+json/);
  });
});
