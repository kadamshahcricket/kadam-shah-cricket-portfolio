import { readFileSync, writeFileSync } from "node:fs";
import { render } from "../.ssr/render.js";
import { SITE_URL as site } from "../src/config/site.js";
import { pageMetadata, sharePath, schema } from "../src/config/pages.js";
const template = readFileSync("dist/index.html", "utf8");
const preview = process.env.VERCEL_ENV === "preview";
const paths = Object.keys(pageMetadata);
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
for (const path of [...paths, "/404"]) {
  const page = pageMetadata[path];
  const title = escape(
    page?.title || "Page Not Found | Kadam Shah Cricket Portfolio",
  );
  const description = escape(
    page?.description || "The requested page could not be found.",
  );
  const url = site + path;
  const image = site + sharePath(page ? path : "/");
  const tags = [
    "<title>" + title + "</title>",
    '<meta name="description" content="' + description + '">',
    page ? '<link rel="canonical" href="' + url + '">' : "",
    preview || !page
      ? '<meta name="robots" ' +
        (preview ? "data-preview " : "") +
        'content="noindex,follow">'
      : "",
    ...Object.entries({
      "og:type": "website",
      "og:site_name": "Kadam Shah Cricket Portfolio",
      "og:title": title,
      "og:description": description,
      "og:url": url,
      "og:image": image,
      "og:image:type": "image/jpeg",
      "og:image:width": 1200,
      "og:image:height": 630,
      "og:image:alt": title,
      "twitter:title": title,
      "twitter:description": description,
      "twitter:card": "summary_large_image",
      "twitter:image": image,
      "twitter:image:alt": title,
    }).map(
      ([key, value]) =>
        "<meta " +
        (key.startsWith("og") ? "property" : "name") +
        '="' +
        key +
        '" content="' +
        value +
        '">',
    ),
  ];
  const html = template
    .replace("</head>", () => tags.join("\n") + "</head>")
    .replace(
      "{}</script>",
      () =>
        JSON.stringify(schema(path, site)).replaceAll("<", "\\u003c") +
        "</script>",
    )
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + render(path) + "</div>",
    );
  writeFileSync("dist/" + (path.slice(1) || "index") + ".html", html);
}
writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map((p) => "<url><loc>" + site + p + "</loc></url>").join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + site + "/sitemap.xml\n",
);
