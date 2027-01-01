// Integration test: build an isolated copy with deliberately synthetic fixture
// content. Never change the actual source tree or its normal dist directory.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const work = mkdtempSync(join(tmpdir(), "lenden-content-"));
const keepPreview = process.argv.includes("--keep-preview");
const astro = join(root, "node_modules/astro/bin/astro.mjs");
const fixtureDate = "2020-01-01";
const marker = "Fixture content for build validation only.";

function write(path, text) {
  writeFileSync(join(work, path), text);
}

function build(mode, expectedError) {
  const result = spawnSync(process.execPath, [astro, "build"], {
    cwd: work,
    env: {
      ...process.env,
      PUBLIC_SITE_MODE: mode,
      ASTRO_TELEMETRY_DISABLED: "1",
    },
    encoding: "utf8",
    timeout: 120_000,
    maxBuffer: 4 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (expectedError) {
    assert.notEqual(
      result.status,
      0,
      "Invalid frontmatter must fail the build",
    );
    assert.match(result.stdout + result.stderr, expectedError);
  } else {
    assert.equal(result.status, 0, result.stdout + result.stderr);
  }
}

function blog(id, extra = "", body = "", publishDate = fixtureDate) {
  write(
    `src/content/blog/${id}.md`,
    `---
title: "Fixture ${id}"
description: "Synthetic test description."
author: "Fixture author"
category: "Test"
publishDate: "${publishDate}"
${extra}---
## Test heading

${marker}

- A list item
- Another item

${body}
`,
  );
}

function help(id, extra = "") {
  write(
    `src/content/help/${id}.md`,
    `---
title: "Fixture help ${id}"
description: "Synthetic help description."
category: "Test"
lastReviewed: "${fixtureDate}"
${extra}---
## Test steps

1. First step
2. Second step

${marker}
`,
  );
}

function html(route) {
  return readFileSync(join(work, "dist", route, "index.html"), "utf8");
}

function verifyRoutes(mode, approved = false, noticeApproved = false) {
  const indexable = mode === "public" && approved;
  const waitlistActive = indexable && noticeApproved;
  const article = html("blog/fixture-article");
  const guide = html("help/fixture-guide");
  const blogIndex = html("blog");
  const helpIndex = html("help");
  assert.match(blogIndex, /href="\/blog\/fixture-article\/"/);
  assert.match(helpIndex, /href="\/help\/fixture-guide\/"/);
  assert.match(blogIndex, /href="\/blog\/fixture-related\/"/);
  assert.match(helpIndex, /href="\/help\/fixture-related\/"/);
  // Existing initial drafts and synthetic future/default drafts must not leak.
  for (const [kind, page] of [
    ["blog", blogIndex],
    ["help", helpIndex],
  ]) {
    for (const name of readdirSync(join(work, "src/content", kind))) {
      if (!name.endsWith(".md")) continue;
      const md = readFileSync(join(work, "src/content", kind, name), "utf8");
      if (
        /^draft: true$/m.test(md) ||
        name.includes("fixture-default-draft") ||
        name.includes("fixture-future")
      ) {
        const route = `${kind}/${name.slice(0, -3)}`;
        assert.ok(
          !page.includes(`href="/${route}/"`),
          `Unpublished listing link: ${route}`,
        );
        assert.ok(
          !existsSync(join(work, "dist", route)),
          `Unpublished detail: ${route}`,
        );
      }
    }
  }
  for (const page of [blogIndex, helpIndex]) {
    if (!indexable)
      assert.match(page, /name="robots" content="noindex, nofollow"/);
    else assert.match(page, /name="robots" content="index, follow"/);
  }
  assert.match(article, /href="\/blog\/"/);
  assert.match(guide, /href="\/help\/"/);
  const relatedArticle = html("blog/fixture-related");
  assert.match(relatedArticle, /<img[^>]+alt="Fixture illustration"/);
  const legal = html("fixture-legal");
  const home = html("");
  assert.match(
    home,
    /href="\/blog\/(?:keeping-track-of-money|fixture-article)\/"/,
  );
  assert.doesNotMatch(
    home,
    /href="\/blog\/fixture-(?:draft|default-draft|future|future-publish)\/"/,
  );
  const productPages = [
    home,
    html("features"),
    html("how-it-works"),
    html("download"),
  ];
  const supportPages = [
    html("about"),
    html("contact"),
    html("faq"),
    html("privacy-policy"),
    html("terms"),
    readFileSync(join(work, "dist", "404.html"), "utf8"),
  ];
  const [about, contact, faq, privacy, terms] = supportPages;
  const filtered = [
    "blog/fixture-draft",
    "blog/fixture-default-draft",
    "blog/fixture-future",
    "blog/fixture-future-publish",
    "help/fixture-draft",
    "help/fixture-default-draft",
    "help/fixture-future",
  ];
  for (const route of filtered) {
    assert.ok(
      !existsSync(join(work, "dist", route)),
      `Unexpected draft route: ${route}`,
    );
  }
  for (const page of [
    article,
    guide,
    blogIndex,
    helpIndex,
    legal,
    ...productPages,
    ...supportPages,
  ]) {
    assert.match(page, /href="https:\/\/www\.facebook\.com\/lendennotes"/);
    assert.equal((page.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    assert.equal((page.match(/<main(?:\s|>)/g) ?? []).length, 1);
    assert.match(page, /href="#main-content"/);
    const executable = page.replace(
      /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
      "",
    );
    if (!indexable) assert.doesNotMatch(page, /application\/ld\+json/);
    if (page === home) {
      assert.equal((executable.match(/<script(?:\s|>)/g) ?? []).length, 1);
      assert.match(page, /window\.location\.hash === "#privacy-policy"/);
      assert.match(page, /window\.location\.replace\(privacyPath\)/);
      assert.match(page, /privacyPath = "\/privacy-policy\/"/);
      assert.match(page, /id="privacy-policy"/);
    } else {
      assert.doesNotMatch(executable, /<script(?:\s|>)/);
    }
    for (const [, path] of page.matchAll(/href="(\/(?!\/)[^"#?]*)[^"]*"/g)) {
      // Includes stylesheet/favicon links and every site-relative navigation target.
      const target = join(work, "dist", path);
      assert.ok(
        existsSync(target) || existsSync(join(target, "index.html")),
        `Broken internal destination: ${path}`,
      );
    }
  }
  for (const page of [...productPages, ...supportPages]) {
    for (const path of [
      "/blog/",
      "/help/",
      "/about/",
      "/contact/",
      "/faq/",
      "/privacy-policy/",
      "/terms/",
    ]) {
      assert.ok(
        page.includes(`href="${path}"`),
        `Missing support navigation: ${path}`,
      );
    }
  }
  for (const page of indexable ? supportPages.slice(3) : supportPages) {
    assert.match(page, /name="robots" content="noindex, nofollow"/);
    assert.doesNotMatch(page, /rel="canonical"/);
  }
  assert.match(about, /NepaliFx/);
  assert.match(contact, /href="mailto:fxnepali@gmail.com"/);
  assert.match(faq, /<details[^>]*>[\s\S]*?<summary/);
  assert.match(
    privacy,
    /href="https:\/\/nepalifx.com\/lenden-notes\/privacy-policy.html"/,
  );
  if (mode === "preview" && !noticeApproved) {
    assert.match(privacy, /draft for review/);
    assert.match(terms, /Draft for owner review/);
  } else {
    assert.doesNotMatch(privacy, /draft for review/);
    assert.doesNotMatch(terms, /Draft for owner review/);
    if (noticeApproved) {
      assert.match(privacy, /Effective date: 2020-01-01/);
      assert.match(privacy, /30 days/);
      assert.match(privacy, /12 months/);
      assert.match(privacy, /United States/);
      assert.match(privacy, /Formspree/);
      assert.doesNotMatch(privacy, /Review item:/);
    }
  }
  assert.match(article, /Fixture author/);
  assert.match(article, /datetime="2020-01-01"/);
  assert.match(article, /href="\/blog\/fixture-related\/"/);
  assert.doesNotMatch(
    article,
    /href="\/blog\/fixture-(?:draft|default-draft|future|missing|article)\/"/,
  );
  assert.match(article, /<h2[^>]*>Test heading<\/h2>/);
  assert.match(guide, /Applies to Android/);
  assert.match(guide, /href="\/help\/fixture-related\/"/);
  assert.doesNotMatch(guide, /href="\/help\/fixture-draft\/"/);
  assert.match(legal, /Effective date:/);
  // The public release config and environment must both permit indexing.
  for (const page of productPages) {
    assert.match(
      page,
      indexable
        ? /name="robots" content="index, follow"/
        : /name="robots" content="noindex, nofollow"/,
    );
    if (!indexable) assert.doesNotMatch(page, /rel="canonical"/);
    for (const path of ["/download/", "/features/", "/how-it-works/"]) {
      assert.ok(page.includes(`href="${path}"`), `Missing navigation: ${path}`);
    }
    for (const [, path] of page.matchAll(/<img[^>]+src="(\/app\/[^"]+)"/g)) {
      assert.ok(
        existsSync(join(work, "dist", path)),
        `Missing screen: ${path}`,
      );
    }
  }
  // Ensure the filled CTA and its global stylesheet ship together.
  // This guards against markup referencing a variant that has no compiled style.
  for (const page of productPages.slice(0, 3)) {
    assert.match(
      page,
      /<div class="download-cta">.*?<a href="\/download\/" class="button button--primary">/s,
    );
    const styles = [
      ...[...page.matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map(
        (match) => match[1],
      ),
      ...[...page.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(
        (match) => readFileSync(join(work, "dist", match[1]), "utf8"),
      ),
    ].join("\n");
    assert.match(
      styles,
      /\.button\s*\{[^}]*background(?:-color)?\s*:\s*var\(--color-primary[,)]/,
    );
    assert.match(
      styles,
      /\.download-cta\s*\{[^}]*background(?:-color)?\s*:\s*var\(--color-primary-soft\)/,
    );
  }
  const download = html("download");
  assert.match(home, /href="\/download\/#ios-waitlist"/);
  assert.match(home, /window\.location\.hash === "#waitlist"/);
  assert.match(download, /id="ios-waitlist"/);
  assert.match(download, /name="platform" value="ios"/);
  assert.match(download, /name="consent_version" value="ios-launch-v1"/);
  assert.match(download, /type="checkbox" name="consent"[^>]*required/);
  assert.doesNotMatch(download, /type="checkbox"[^>]*checked/);
  if (waitlistActive) {
    assert.match(download, /action="https:\/\/formspree\.io\/f\/xdajoaaq"/);
    assert.doesNotMatch(download, /<fieldset disabled/);
  } else {
    assert.doesNotMatch(download, /action="https:\/\/formspree\.io/);
    assert.match(download, /<fieldset disabled/);
  }

  for (const page of [home, download]) {
    assert.ok(
      page.includes(
        'href="https://play.google.com/store/apps/details?id=com.nepalifx.lendennotes"',
      ),
    );
    assert.match(
      page,
      /<img[^>]*src="\/stores\/google-play-en\.png"[^>]*alt="Get it on Google Play"/,
    );
    assert.doesNotMatch(page, /href="https:\/\/apps\.apple\.com/);
  }
  for (const page of [home, download, html("faq")]) {
    assert.match(page, /coming soon to iPhone \(iOS\)/i);
  }
  assert.match(legal, /name="robots" content="noindex, nofollow"/);
  for (const [page, path] of [
    [article, "blog/fixture-article/"],
    [guide, "help/fixture-guide/"],
  ]) {
    if (indexable) {
      assert.match(page, /name="robots" content="index, follow"/);
      assert.ok(
        page.includes(`rel="canonical" href="https://lendennotes.com/${path}"`),
      );
      assert.ok(
        page.includes(
          `property="og:url" content="https://lendennotes.com/${path}"`,
        ),
      );
      assert.match(page, /name="twitter:card"/);
    } else {
      assert.match(page, /name="robots" content="noindex, nofollow"/);
      assert.doesNotMatch(page, /rel="canonical"|property="og:url"/);
    }
  }
  if (indexable) {
    assert.match(article, /property="og:type" content="article"/);
    assert.match(
      article,
      /property="article:published_time" content="2020-01-01"/,
    );
    assert.match(guide, /property="og:type" content="website"/);
    assert.match(
      article,
      /property="og:image" content="https:\/\/lendennotes\.com\/fixture-card\.png"/,
    );
    assert.match(article, /name="twitter:card" content="summary_large_image"/);
    assert.match(guide, /name="twitter:card" content="summary_large_image"/);
    assert.match(
      guide,
      /property="og:image" content="https:\/\/lendennotes\.com\/social\/og-default.png"/,
    );
    assert.match(home, /property="og:image:width" content="1200"/);
    assert.match(home, /property="og:image:height" content="630"/);
    const graph = (page) =>
      JSON.parse(
        page.match(
          /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
        )[1],
      )["@graph"];
    const app = graph(home).find(
      (node) => node["@type"] === "SoftwareApplication",
    );
    assert.equal(app.name, "LenDen Notes");
    assert.equal(app.operatingSystem, "Android");
    assert.ok(
      app.downloadUrl.includes(
        "https://play.google.com/store/apps/details?id=com.nepalifx.lendennotes",
      ),
    );
    assert.ok(
      !("aggregateRating" in app) && !("offers" in app) && !("review" in app),
    );
    assert.ok(graph(home).some((node) => node["@type"] === "WebSite"));
    const posting = graph(article).find(
      (node) => node["@type"] === "BlogPosting",
    );
    assert.equal(posting.author.name, "Fixture author");
    assert.equal(posting.datePublished, "2020-01-01");
    assert.equal(posting.dateModified, "2020-02-01");
    assert.ok(graph(guide).some((node) => node["@type"] === "BreadcrumbList"));
    assert.match(guide, /aria-label="Breadcrumb"/);
    assert.ok(!graph(faq).some((node) => node["@type"] === "FAQPage"));
  }
  const robots = readFileSync(join(work, "dist", "robots.txt"), "utf8");
  const sitemap = readFileSync(join(work, "dist", "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );
  const actualCanonicals = [];
  const actualTitles = new Set();
  for (const file of readdirSync(join(work, "dist"), {
    recursive: true,
  }).filter((name) => name.endsWith(".html"))) {
    const markup = readFileSync(join(work, "dist", file), "utf8");
    const canonical = markup.match(/rel="canonical" href="([^"]+)"/)?.[1];
    const canIndex = markup.includes('name="robots" content="index, follow"');
    assert.equal(
      Boolean(canonical),
      canIndex,
      `Canonical/index mismatch: ${file}`,
    );
    if (canIndex) {
      assert.ok(canonical.startsWith("https://lendennotes.com/"));
      assert.ok(
        markup.includes('property="og:url" content="' + canonical + '"'),
      );
      assert.ok(markup.includes('name="description"'));
      assert.ok(markup.includes('property="og:image"'));
      const title = markup.match(/<title>([^<]+)<\/title>/)?.[1];
      assert.ok(
        title && !actualTitles.has(title),
        `Missing/duplicate title: ${file}`,
      );
      actualTitles.add(title);
      actualCanonicals.push(canonical);
      assert.ok(markup.includes('type="application/ld+json"'));
    } else {
      assert.match(markup, /name="robots" content="noindex, nofollow"/);
      assert.doesNotMatch(markup, /property="og:url"|application\/ld\+json/);
    }
  }
  assert.equal(new Set(locs).size, locs.length);
  assert.deepEqual(
    locs.slice().sort(),
    actualCanonicals.slice().sort(),
    "Sitemap and indexable HTML must match exactly",
  );
  if (indexable) {
    assert.match(robots, /Sitemap: https:\/\/lendennotes\.com\/sitemap.xml/);
    assert.match(robots, /User-agent: OAI-SearchBot\nAllow: \/\n/);
    assert.match(robots, /User-agent: GPTBot\nDisallow: \/\n/);
    assert.ok(locs.includes("https://lendennotes.com/"));
    assert.match(
      sitemap,
      /<loc>https:\/\/lendennotes\.com\/blog\/fixture-article\/<\/loc><lastmod>2020-02-01<\/lastmod>/,
    );
    assert.doesNotMatch(
      sitemap,
      /fixture-legal|privacy-policy|\/terms\/|404|fixture-(?:draft|future|default-draft)/,
    );
  } else {
    assert.equal(locs.length, 0);
    assert.match(robots, /User-agent: \*\nDisallow: \/\n/);
    assert.doesNotMatch(robots, /Sitemap:/);
  }
}

try {
  for (const path of [
    "src",
    "public",
    "astro.config.mjs",
    "package.json",
    "tsconfig.json",
  ]) {
    cpSync(join(root, path), join(work, path), { recursive: true });
  }
  // Share installed package files read-only; keep Astro/Vite generated caches
  // local to the fixture rather than linking the entire node_modules directory.
  mkdirSync(join(work, "node_modules"));
  for (const name of readdirSync(join(root, "node_modules"))) {
    if (!name.startsWith(".")) {
      symlinkSync(
        join(root, "node_modules", name),
        join(work, "node_modules", name),
      );
    }
  }

  blog(
    "fixture-article",
    'draft: false\nrelated: [fixture-related, fixture-draft, fixture-default-draft, fixture-future, fixture-missing, fixture-article, fixture-related]\nupdatedDate: "2020-02-01"\nsocialImage:\n  path: "/fixture-card.png"\n  alt: "Fixture image"\n',
  );
  blog(
    "fixture-related",
    'draft: false\nimage:\n  src: "./fixture-image.png"\n  alt: "Fixture illustration"\n',
  );
  blog("fixture-draft", "draft: true\n");
  blog("fixture-default-draft");
  blog("fixture-future", 'draft: false\nupdatedDate: "9999-12-31"\n');
  blog("fixture-future-publish", "draft: false\n", "", "9999-12-31");
  help(
    "fixture-guide",
    "draft: false\nplatforms: [android]\nappVersion: '1.0'\nrelated: [fixture-related, fixture-draft]\n",
  );
  help("fixture-related", "draft: false\n");
  help("fixture-draft", "draft: true\n");
  help("fixture-default-draft");
  help("fixture-future", "draft: false\n");
  const futureHelp = join(work, "src/content/help/fixture-future.md");
  writeFileSync(
    futureHelp,
    readFileSync(futureHelp, "utf8").replace(fixtureDate, "9999-12-31"),
  );

  // A real, tiny PNG test asset, never part of the actual website.
  writeFileSync(
    join(work, "public/fixture-card.png"),
    Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFElEQVR4nGPkL8tjwAaYsIoOWgkAwpsBA+jEYu4AAAAASUVORK5CYII=",
      "base64",
    ),
  );
  cpSync(
    join(work, "public/fixture-card.png"),
    join(work, "src/content/blog/fixture-image.png"),
  );
  write(
    "src/pages/fixture-legal.astro",
    `---
import LegalLayout from "../layouts/LegalLayout.astro";
---
<LegalLayout title="Fixture legal" description="Layout test only." effectiveDate="${fixtureDate}" noindex>
  <h2>Example heading</h2><p>${marker}</p>
</LegalLayout>
`,
  );

  // Exercise both release flag values independently of the actual repository state.
  const siteFile = join(work, "src/config/site.mjs");
  const sourceConfig = readFileSync(siteFile, "utf8");
  assert.match(sourceConfig, /releaseApproved: (?:true|false)/);
  writeFileSync(
    siteFile,
    sourceConfig
      .replace(/releaseApproved: (?:true|false)/, "releaseApproved: false")
      .replace(/noticeApproved: (?:true|false)/, "noticeApproved: false")
      .replace(/effectiveDate: "[^"]*"/, 'effectiveDate: ""'),
  );
  build("preview");
  verifyRoutes("preview");
  console.log(
    "PASS: preview renders approved fixtures only; draft and future content excluded.",
  );
  if (keepPreview)
    cpSync(join(work, "dist"), join(work, "preview-snapshot"), {
      recursive: true,
    });

  build("public");
  verifyRoutes("public", false);
  console.log(
    "PASS: an unapproved public-mode build remains entirely non-indexable.",
  );
  // Simulate an approved launch in the isolated fixture only.
  const config = readFileSync(siteFile, "utf8");
  assert.match(config, /releaseApproved: false/);
  writeFileSync(
    siteFile,
    config.replace("releaseApproved: false", "releaseApproved: true"),
  );
  build("preview");
  verifyRoutes("preview", true);
  console.log(
    "PASS: approved config without public mode is still non-indexable.",
  );
  build("public");
  verifyRoutes("public", true);
  // A separate legal approval is required before the form can accept submissions.
  writeFileSync(
    siteFile,
    readFileSync(siteFile, "utf8")
      .replace("noticeApproved: false", "noticeApproved: true")
      .replace('effectiveDate: ""', 'effectiveDate: "2020-01-01"'),
  );
  build("public");
  verifyRoutes("public", true, true);
  console.log(
    "PASS: approved public mode has matching sitemap, robots, canonicals, social metadata and truthful schema.",
  );

  blog("fixture-invalid", 'draft: false\nupdatedDate: "2019-12-31"\n');
  build("preview", /updatedDate|Updated date cannot precede publication/);
  console.log("PASS: invalid frontmatter rejects the build.");
  rmSync(join(work, "src/content/blog/fixture-invalid.md"));
  blog("fixture-invalid-heading", "draft: false\n", "# Unexpected H1");
  build("preview", /Content body must start at H2/);
  console.log("PASS: duplicate page-title heading rejects the build.");
  rmSync(join(work, "src/content/blog/fixture-invalid-heading.md"));
  blog(
    "fixture-missing-image",
    'draft: false\nsocialImage:\n  path: "/missing-card.png"\n  alt: "Missing image"\n',
  );
  build("public", /Social image file is missing/);
  console.log("PASS: missing social image rejects the build.");
} finally {
  if (keepPreview) {
    console.log(
      `Fixture preview retained for local QA: ${join(work, "preview-snapshot")}`,
    );
  } else {
    rmSync(work, { recursive: true, force: true });
  }
}
