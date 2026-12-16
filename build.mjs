import { build } from "esbuild";
import {
  mkdirSync,
  readFileSync as read,
  writeFileSync as write,
  readdirSync,
} from "node:fs";
const assets = Object.fromEntries(
  readdirSync("media")
    .filter((x) => x.endsWith(".jpg"))
    .map((x) => [x.slice(0, -4), "media/" + x]),
);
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
      'import App from "./App"; import {createElement} from "react"; import {renderToString} from "react-dom/server"; module.exports=renderToString(createElement(App));',
    resolveDir: process.cwd(),
  },
  platform: "node",
  bundle: true,
  format: "cjs",
  packages: "external",
  write: false,
});
const result = { exports: {} };
new Function("module", "require", "media", server.outputFiles[0].text)(
  result,
  createRequire(import.meta.url),
  assets,
);
const url = "https://www.kacperantoniak.pl/";
const title =
  "Kacper Antoniak – montażysta wideo | YouTube, rolki i color grading";
const description =
  "Montuję filmy na YouTube, rolki na Instagram i TikToki dla twórców i marek. Zobacz moje realizacje dla OGLIFE i FishYourKicks i zapytaj o wycenę montażu.";
const person = { "@id": url + "#kacper" };
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      url,
      name: "Kacper Antoniak",
      inLanguage: "pl-PL",
      author: person,
    },
    {
      "@type": "Person",
      ...person,
      name: "Kacper Antoniak",
      url,
      jobTitle: "Montażysta wideo",
      knowsAbout: ["Montaż filmów na YouTube", "Montaż rolek", "Color grading"],
    },
  ],
};
cpSync("media", "dist/media", { recursive: true });
cpSync("favicon.png", "dist/favicon.png");
write(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n",
);
write(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>`,
);
write(
  "dist/index.html",
  `<!doctype html><html lang="pl"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/png" sizes="192x192" href="favicon.png">
<link rel="apple-touch-icon" href="favicon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${url}media/premiere.jpg">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<style>${font}${read("style.css", "utf8")}</style>
<noscript><style>.block{opacity:1;transform:none}</style></noscript>
</head><body><div id="root">${result.exports}</div><script>const media=${JSON.stringify(assets)};${js.replace(/<\/script/gi, "<\\/script")}</script></body></html>`,
);
