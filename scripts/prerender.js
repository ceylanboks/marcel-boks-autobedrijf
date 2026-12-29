// Maakt na de build per pagina een eigen HTML-bestand, zodat Google elke pagina apart vindt.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { PAGES, SITE_URL, render } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");

function replaceOnce(html, search, replacement) {
  if (html.split(search).length !== 2) {
    throw new Error(`Niet precies één keer gevonden in index.html: ${search}`);
  }
  return html.replace(search, () => replacement);
}

for (const [page, { path, title, description }] of Object.entries(PAGES)) {
  const url = SITE_URL + path;
  const head =
    page === "notFound"
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />`;

  let html = template;
  html = replaceOnce(html, `<title>${PAGES.home.title.nl} |`, `<title>${title.nl} |`);
  html = replaceOnce(
    html,
    `<meta name="description" content="${PAGES.home.description}" />`,
    `<meta name="description" content="${description}" />\n    ${head}`,
  );
  html = replaceOnce(
    html,
    `<meta property="og:description" content="${PAGES.home.description}" />`,
    `<meta property="og:description" content="${description}" />`,
  );
  html = replaceOnce(
    html,
    '<div id="root"></div>',
    `<div id="root" data-page="${page}">${render(page)}</div>`,
  );
  writeFileSync(`dist${path === "/" ? "/index" : path}.html`, html);
}

const urls = Object.entries(PAGES)
  .filter(([page]) => page !== "notFound")
  .map(([, { path }]) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
  .join("\n");
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

rmSync("dist-ssr", { recursive: true });
console.log(`${Object.keys(PAGES).length} pagina's gemaakt`);
