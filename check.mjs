import assert from "node:assert/strict";
import { readFileSync as read, existsSync } from "node:fs";
const paths = [
  ...read("dist/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
].map((m) => m[1]);
const titles = new Set(),
  links = new Set();
let count = 0;
for (const url of paths) {
  const path = new URL(url).pathname;
  const html = read("dist" + path + "index.html", "utf8").split(
    "<script>const pageSlug",
  )[0];
  assert.equal(html.split("<h1>").length, 2, path);
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
  titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  for (const [, v] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
    const l = new URL(v, url);
    const a = l.pathname;
    if (a.endsWith("/")) links.add(l.origin + a);
    assert.ok(
      existsSync("dist" + a + (a.endsWith("/") ? "index.html" : "")),
      v,
    );
  }
  for (const [img] of html.matchAll(/<img [^>]+>/g))
    assert.match(img, /alt="[^"]+"/);
  const graph = JSON.parse(
    html.match(/application\/ld\+json">(.+?)<\/script>/)[1],
  )["@graph"];
  if (path.includes("/realizacje/")) {
    const editor = graph.find((g) => g["@type"] === "Person");
    const org = graph.find((g) => g["@type"] === "Organization");
    const h = html.match(/<h1>(.*?)<\/h1>/)[1];
    assert.ok(
      h.includes(editor.name) && h.includes(org.name) && h.includes("Montaż"),
      path,
    );
    for (const { item } of graph.find((g) => g["@type"] === "ItemList")
      .itemListElement) {
      assert.equal(item.editor["@id"], editor["@id"]);
      assert.equal(item.sourceOrganization["@id"], org["@id"]);
      assert.ok(html.includes(item.url), item.name);
      count++;
    }
  }
}
assert.equal(titles.size, paths.length);
assert.deepEqual(new Set(paths), links);
console.log(
  "OK. Strony:",
  paths.length,
  "Filmy z przypisanym montażem:",
  count,
);
