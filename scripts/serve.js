import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname } from "node:path";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".txt": "text/plain",
  ".xml": "application/xml",
};
const headers = JSON.parse(readFileSync("vercel.json")).headers;
createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file =
    "dist" +
    (path === "/" ? "/index.html" : extname(path) ? path : path + ".html");
  const valid =
    /^dist[/a-z0-9_.-]+$/i.test(file) &&
    !file.includes("..") &&
    types[extname(file)] &&
    existsSync(file);
  for (const rule of headers)
    if (new RegExp("^" + rule.source + "$").test(path))
      for (const { key, value } of rule.headers) res.setHeader(key, value);
  res.setHeader("Content-Type", valid ? types[extname(file)] : types[".html"]);
  res.statusCode = valid ? 200 : 404;
  res.end(readFileSync(valid ? file : "dist/404.html"));
}).listen(4275, "127.0.0.1");
