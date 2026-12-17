import { build } from "esbuild";
import {
  mkdirSync,
  readFileSync as read,
  writeFileSync as write,
  readdirSync,
} from "node:fs";
const assets = Object.fromEntries(
  readdirSync("media")
    .filter((x) => /\.(?:jpg|jpeg|webp|png)$/i.test(x))
    .map((x) => [x.slice(0, x.lastIndexOf(".")), "/media/" + x]),
);
if (!assets.przed || !assets.po)
  throw Error("Dodaj oba kadry przed i po do folderu media.");
const js = (
  await build({
    entryPoints: ["App.tsx"],
    bundle: true,
    minify: true,
    write: false,
    define: { "process.env.NODE_ENV": '"production"' },
    legalComments: "inline",
  })
).outputFiles[0].text;
const font = ["latin-ext", "latin"]
  .map(
    (name, i) =>
      "@font-face{font-family:Manrope;font-weight:200 800;src:url(data:font/woff2;base64," +
      read(
        "node_modules/@fontsource-variable/manrope/files/manrope-" +
          name +
          "-wght-normal.woff2",
        "base64",
      ) +
      ') format("woff2");unicode-range:' +
      (i ? "U+0000-00FF,U+2000-206F,U+20AC,U+2122" : "U+0100-024F") +
      "}",
  )
  .join("");
mkdirSync("dist", { recursive: true });
import { cpSync } from "node:fs";
import { createRequire } from "node:module";
const server = await build({
  stdin: {
    contents:
      'import App from "./App"; import {createElement} from "react"; import {renderToString} from "react-dom/server"; import {projects,projectFilms} from "./Works"; module.exports={render:()=>renderToString(createElement(App)),projects,projectFilms};',
    resolveDir: process.cwd(),
  },
  platform: "node",
  bundle: true,
  format: "cjs",
  packages: "external",
  write: false,
});

const base = "https://www.kacperantoniak.pl/";
const pages = JSON.parse(read("pages.json", "utf8"));
const result = { exports: {} };
const run = new Function(
  "module",
  "require",
  "media",
  "pageSlug",
  server.outputFiles[0].text,
);
const requireFromHere = createRequire(import.meta.url);
run(result, requireFromHere, assets, "");
const { projects, projectFilms } = result.exports;
for (const p of projects) pages[p.slug] = [p.title, p.summary];

const address = (k) => base + (k ? k + "/" : "");
cpSync("media", "dist/media", { recursive: true });
cpSync("favicon.png", "dist/favicon.png");
write(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "sitemap.xml\n",
);
write(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(
    pages,
  )
    .map((k) => "<url><loc>" + address(k) + "</loc></url>")
    .join("\n")}</urlset>`,
);
write("dist/app.js", js);
write("dist/site.css", font + read("style.css", "utf8"));
write(
  "dist/404.html",
  '<html lang="pl"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Nie znaleziono strony</title><p>Nie znaleziono strony. <a href="/">Wróć do portfolio Kacpra Antoniaka</a></p></html>',
);
for (const [slug, [title, description]] of Object.entries(pages)) {
  const url = address(slug);
  const instance = { exports: {} };
  run(instance, requireFromHere, assets, slug);
  const markup = instance.exports.render();
  const project = projects.find((p) => p.slug === slug);
  const clips = project ? projectFilms(project) : [];
  const thumbnail = (f) => new URL(assets[f.id], base).href;
  const shareImage = project
    ? thumbnail(clips[0])
    : slug === "color-grading"
      ? base + "media/timeline.jpg"
      : base + "media/premiere.jpg";
  const person = { "@id": base + "#kacper" },
    site = { "@id": base + "#website" };
  const service = [
    "montaz-rolek",
    "montaz-filmow",
    "color-grading",
    "reklamy-produktowe",
    "motion-design",
  ].includes(slug);
  const brand = { "@id": url + "#marka" };
  const listing = { "@id": url + "#filmy" };
  const extra = project
    ? [
        {
          "@type": "Organization",
          ...brand,
          name: project.brand,
          alternateName: project.alias || undefined,
        },
        {
          "@type": "ItemList",
          ...listing,
          name: "Filmy dla " + project.brand + " – montaż Kacper Antoniak",
          numberOfItems: clips.length,
          itemListElement: clips.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "CreativeWork",
              "@id": url + "#film-" + f.id,
              name: f.title,
              url: f.url,
              editor: person,
              sourceOrganization: brand,
              thumbnailUrl: thumbnail(f),
              genre: project.role,
            },
          })),
        },
      ]
    : [];
  const escapeHtml = (v) =>
    v
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        ...site,
        url: base,
        name: "Kacper Antoniak",
        inLanguage: "pl-PL",
        author: person,
      },
      {
        "@type": "Person",
        ...person,
        sameAs: ["https://www.instagram.com/xkacper_antoniak/"],
        name: "Kacper Antoniak",
        url: base,
        jobTitle: "Montażysta wideo",
        knowsAbout: ["Montaż filmów", "Color grading", "Motion design"],
      },
      {
        "@type":
          slug === "portfolio"
            ? "CollectionPage"
            : slug === "o-mnie"
              ? "AboutPage"
              : slug === "wycena"
                ? "ContactPage"
                : "WebPage",
        url,
        name: title,
        description,
        inLanguage: "pl-PL",
        isPartOf: site,
        author: person,
        mainEntity: project
          ? listing
          : service
            ? {
                "@type": "Service",
                name: title.split(" | ")[0],
                provider: person,
                url,
                description,
              }
            : undefined,
      },
      ...extra,
    ],
  };
  const dir = "dist/" + slug;
  mkdirSync(dir, { recursive: true });
  write(
    dir + "/index.html",
    `<!doctype html><html lang="pl"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon.png">
<link rel="apple-touch-icon" href="/favicon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:image" content="${shareImage}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link rel="stylesheet" href="/site.css">
<noscript><style>.block{opacity:1;transform:none}</style></noscript>
</head><body><div id="root">${markup}</div><script>const pageSlug=${JSON.stringify(slug)},media=${JSON.stringify(assets).replaceAll("<", "\\u003c")};</script><script src="/app.js"></script></body></html>`,
  );
}
