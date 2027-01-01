// Exercise the actual static HTTP server (including real status, redirects,
// headers and internal destinations). Requires a preview build and a running
// container; defaults to the loopback-only port in DEPLOYMENT.md.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { resolve, relative, join } from "node:path";

const base = new URL(process.argv[2] ?? "http://127.0.0.1:8080");
assert.ok(
  ["127.0.0.1", "localhost"].includes(base.hostname),
  "Use loopback staging, not production.",
);
const root = resolve("dist");
const htmlFiles = readdirSync(root, { recursive: true })
  .filter((path) => path.endsWith(".html"))
  .map((path) => join(root, path));
assert.ok(htmlFiles.length >= 19, "Expected normal published build.");
const checked = new Set();

async function check(path, status = 200) {
  const response = await fetch(new URL(path, base), {
    redirect: "manual",
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, status, path);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
  return response;
}

let htmlCount = 0;
for (const file of htmlFiles) {
  const path = "/" + relative(root, file).replace(/index\.html$/, "");
  const is404 = path === "/404.html";
  const r = await check(path, is404 ? 404 : 200);
  const html = await r.text();
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/, path);
  assert.match(html, /<h1[ >]/, path);
  assert.doesNotMatch(html, /rel="canonical"/, path);
  if (!is404)
    assert.match(r.headers.get("cache-control") ?? "", /no-cache/, path);
  htmlCount++;
  // Generated templates use double-quoted href/src. Match only same-site
  // paths and fragment targets; external links need a separate human check.
  for (const [, attr] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (!attr.startsWith("/") && !attr.startsWith("#")) continue;
    const url = new URL(attr.replaceAll("&amp;", "&"), new URL(path, base));
    if (url.origin !== base.origin) continue;
    const destination = url.pathname + url.search;
    if (!checked.has(destination)) {
      const result = await check(
        destination,
        destination === "/404.html" ? 404 : 200,
      );
      if (destination.startsWith("/_astro/"))
        assert.match(
          result.headers.get("cache-control") ?? "",
          /max-age=31536000/,
        );
      await result.arrayBuffer();
      checked.add(destination);
    }
    if (url.hash) {
      const target = new URL(url.pathname, base);
      const targetResponse = await check(
        target.pathname,
        target.pathname === "/404.html" ? 404 : 200,
      );
      const targetHtml = await targetResponse.text();
      assert.ok(
        targetHtml.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
        `Missing fragment ${url}`,
      );
    }
  }
  assert.ok(readFileSync(file, "utf8").length > 100, path);
}
const health = await check("/healthz");
assert.equal((await health.text()).trim(), "ok");
const privacy = await check("/privacy-policy", 301);
assert.equal(privacy.headers.get("location"), "/privacy-policy/");
assert.match(
  await (await check("/privacy-policy/")).text(),
  /nepalifx\.com\/lenden-notes\/privacy-policy\.html/,
);
assert.match(await (await check("/robots.txt")).text(), /Disallow: \//);
assert.doesNotMatch(await (await check("/sitemap.xml")).text(), /<loc>/);
for (const path of [
  "/missing-page-v09/",
  "/missing-image.png",
  "/.env",
  "/src/config/site.mjs",
  "/package.json",
]) {
  const response = await check(path, 404);
  assert.match(await response.text(), /Page not found\./);
}
console.log(
  `PASS: ${htmlCount} HTML responses, ${checked.size} internal destinations, real 404, privacy redirect, health, cache and security headers.`,
);
