import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { pageMetadata, sharePath } from "../src/config/pages.js";
import { SITE_URL } from "../src/config/site.js";
const paths = Object.keys(pageMetadata);
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
const titles = new Set(),
  descriptions = new Set();
for (const path of paths) {
  const file = path.slice(1) || "index";
  const html = readFileSync("dist/" + file + ".html", "utf8");
  const canonical = SITE_URL + path;
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  assert.ok(
    html.includes('<link rel="canonical" href="' + canonical + '">'),
    path,
  );
  assert.ok(!html.includes("noindex"), path);
  assert.ok(sitemap.includes("<loc>" + canonical + "</loc>"));
  const image = sharePath(path);
  assert.ok(
    html.includes('property="og:image" content="' + SITE_URL + image + '"'),
  );
  assert.ok(existsSync("dist" + image));
  const entities = JSON.parse(html.match(/application\/ld\+json">([^<]+)</)[1])[
    "@graph"
  ];
  assert.ok(entities.some((e) => e["@type"] === "Person"));
  if (path !== "/")
    assert.ok(entities.some((e) => e["@type"] === "BreadcrumbList"));
  if (path === "/" || path === "/about")
    assert.ok(
      entities.some((e) => e["@type"] === "ProfilePage" && e.mainEntity),
    );
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (href.startsWith("/"))
      assert.ok(paths.includes(href.split("#")[0]), href);
    if (href.includes("#")) {
      const [route] = href.split("#");
      const destination = route.startsWith("/")
        ? readFileSync("dist/" + (route.slice(1) || "index") + ".html", "utf8")
        : html;
      assert.ok(destination.includes('id="' + href.split("#")[1] + '"'), href);
    }
  }
  titles.add(html.match(/<title>([^<]+)<\/title>/)[1]);
  descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)[1]);
  console.log(path, "OK");
}
assert.equal(titles.size, paths.length);
assert.equal(descriptions.size, paths.length);
assert.ok(
  readFileSync("dist/robots.txt", "utf8").includes(SITE_URL + "/sitemap.xml"),
);
assert.ok(readFileSync("dist/404.html", "utf8").includes("noindex"));
