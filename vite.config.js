import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { projects } from "./src/data/projects.ts";
import {
  DEFAULT_DESCRIPTION,
  SITE_URL,
  fullTitle,
  pages,
} from "./src/data/pages.js";

// Every page on the site, with what search engines and link previews should see.
const routes = [
  { path: "/", title: fullTitle(), description: DEFAULT_DESCRIPTION },
  { path: "/work", title: fullTitle(pages.work.title), description: pages.work.description },
  { path: "/about", title: fullTitle(pages.about.title), description: pages.about.description },
  { path: "/certifications", title: fullTitle(pages.certifications.title), description: pages.certifications.description },
  ...projects.map((project) => ({
    path: project.href,
    title: fullTitle(project.title),
    description: project.summary ?? project.description,
  })),
];

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// GitHub Pages serves each page from a folder and redirects /work to /work/,
// so the trailing-slash address is the real one.
function pageUrl(routePath) {
  return routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}/`;
}

function withMeta(html, route) {
  const url = pageUrl(route.path);
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
}

// GitHub Pages only returns a normal (200) response for files that exist.
// Writing an index.html for every page means search engines can index them,
// each with its own title and description. 404.html covers everything else.
function staticPages() {
  let outDir = "dist";

  return {
    name: "portfolio-static-pages",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = routes
        .map(
          (route) =>
            `  <url>\n    <loc>${pageUrl(route.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
        )
        .join("\n");

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

      for (const route of routes) {
        const file = path.join(outDir, route.path, "index.html");
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, withMeta(template, route));
      }

      fs.writeFileSync(path.join(outDir, "404.html"), template);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPages()],
});
