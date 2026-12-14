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
    .map((x) => [
      x.slice(0, -4),
      "data:image/jpeg;base64," + read("media/" + x, "base64"),
    ]),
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
write(
  "dist/index.html",
  `<!doctype html><html lang="pl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${read("favicon.svg", "base64")}"><title>Kacper Antoniak | Montaż wideo i color grading</title><style>${font}${read("style.css", "utf8")}</style></head><body><div id="root"></div><script>const media=${JSON.stringify(assets)};${js.replace(/<\/script/gi, "<\\/script")}</script></body></html>`,
);
