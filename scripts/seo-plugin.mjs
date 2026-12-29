// Runs at the end of "npm run build". Search engines and social networks read
// the HTML before the app starts, so every page gets its own file with the right
// title, description and link. It also writes sitemap.xml and robots.txt.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { SITE_URL, pages } from "../src/seo/pages.js";

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`SEO: ${pattern} not found in index.html`);
  return html.replace(pattern, (_, start, end) => start + value + end);
}

function pageHtml(template, page) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = SITE_URL + page.path;
  let html = template;
  html = replaceOnce(html, /(<html lang=")[^"]*(")/, page.lang);
  html = replaceOnce(html, /(<title>)[^<]*(<\/title>)/, title);
  html = replaceOnce(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, description);
  html = replaceOnce(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, title);
  html = replaceOnce(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, description);
  html = replaceOnce(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, url);
  html = replaceOnce(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url);
  return html;
}

export default function seoPlugin() {
  let outDir;
  return {
    name: "thefoodit-seo",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    // the two fonts of the first screen start downloading at once
    transformIndexHtml: {
      order: "post",
      handler(html, { bundle }) {
        const fonts = ["barlow-condensed-latin-700", "roboto-latin-400"].map((name) =>
          Object.keys(bundle).find((file) => file.includes(name) && file.endsWith(".woff2"))
        );
        return fonts.filter(Boolean).map((file) => ({
          tag: "link",
          attrs: { rel: "preload", as: "font", type: "font/woff2", href: `/${file}`, crossorigin: "" },
          injectTo: "head",
        }));
      },
    },
    closeBundle() {
      const template = readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const page of pages) {
        const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
        writeFileSync(path.join(outDir, file), pageHtml(template, page));
      }
      const urls = pages.map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`);
      writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
      );
      writeFileSync(
        path.join(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
      );
    },
  };
}
