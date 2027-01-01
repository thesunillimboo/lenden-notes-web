# LenDen Notes — editorial and publishing workflow

The website uses Astro's built-in Markdown Content Collections. No separate CMS, database or content API is required at launch. Git is the source of truth; use a branch and pull request for content changes.

## Where content lives

| Content                          | Source folder       | Public URL after approval |
| -------------------------------- | ------------------- | ------------------------- |
| Educational blog articles        | `src/content/blog/` | `/blog/<filename>/`       |
| App guidance and troubleshooting | `src/content/help/` | `/help/<filename>/`       |

Use one lowercase, hyphen-separated `.md` filename per entry, e.g. `recording-a-repayment.md`. The filename is the stable URL slug. Do not rename a published file without planning a redirect. Nested folders and Markdown content with alternate slug overrides are not supported in the initial workflow.

## Starting a blog draft

Create a new Markdown file under `src/content/blog/`:

```markdown
---
title: "A useful article title"
description: "A clear summary of what the reader will learn."
category: "Everyday money records"
author: "LenDen Notes"
publishDate: "2026-12-31"
draft: true
related: []
---

## First useful heading

Write the article here.
```

The title, description, category, author and publication date are required. Replace the example date and author with accurate, approved values; do not invent authors or credentials. Use `updatedDate: "YYYY-MM-DD"` only when substantively updated. Date fields are quoted ISO calendar dates, not timestamps. An optional `image` object uses an actual local image and its meaningful alt text:

```yaml
image:
  src: "../../assets/example-image.png"
  alt: "Describe what the reader needs to understand from the image"
```

The image path is relative to the article file. Add the real asset before adding its reference. Do not use example paths in live content.

## Starting a help draft

Create a file under `src/content/help/`:

```markdown
---
title: "How to record a repayment"
description: "Learn how to record a repayment against an existing record."
category: "Managing records"
lastReviewed: "2026-12-31"
draft: true
related: []
---

## Steps

Document the tested steps from the released app.
```

Title, description, category and last-reviewed date are required. Optional `platforms: [android]` and `appVersion: "1.2.3"` must reflect the release actually tested, not anticipated features. Leave them unset if unverified. Never imply an iOS release by adding an unsupported platform.

## Shared content fields

- `draft`: defaults to `true` if omitted. Only explicitly setting `false` after approval can make content eligible for publishing.
- `related`: optional array of existing same-collection filename slugs, without extension or URL prefix. Related links are filtered to published entries only, excluding self-links and duplicates. Add meaningful cross-collection links in Markdown after checking their destinations.
- `socialImage`: optional object with `path` (stable local PNG, JPEG or WebP URL in `public/`, such as `/images/share/example.png`) and `alt`. Supply an approved actual asset, not a placeholder. The build rejects a rendered page with a missing file. No image is advertised if none is supplied.
- The layout renders the H1 from `title`. Start body headings at H2 (`##`); use H3 for subtopics. The build rejects a published content body containing another H1. Use ordinary Markdown paragraphs, links, lists, images and tables. Do not paste scripts, embed untrusted HTML or duplicate frontmatter titles.
- Drafts and future-dated blog publication/update dates or help review dates are excluded from generated pages and automatic related links in both public and preview builds. Dates are compared in UTC. Publishing a future-dated entry still requires a rebuild after that date.
- Blog entries sort by publication date descending; help entries sort by title. Future listings and sitemap must use the same published-content helpers, never unfiltered collection queries.

**Draft source is not private.** This is a public repository. A draft is absent from generated website pages, but anyone with access to the repository can read its Markdown and any committed assets. Never commit private ledger values, personal customer information, passwords, unpublished business-sensitive material or internal documents.

## Editorial review checklist

1. Identify one real reader question and write a helpful answer.
2. Confirm claims, current app screens, platform applicability, permissions and workflow against the released app. Use anonymised examples and approved images.
3. Check the title, summary, author, category, dates, accessible headings, descriptive links, image alt text and related content.
4. Keep `draft: true` until editorial approval. Review Markdown in a PR. Use `npm run review:content` to view dated drafts locally without changing the repository, normal build output or publication flags. Never commit a publication flag change before approval.
5. After approval, set `draft: false`, use the real publication/review date, and run `npm run verify`. Verify the generated page at its intended route. Check that every manual link resolves; draft filtering cannot repair an incorrect link typed inside Markdown.
6. Merge after checks pass. Publishing to the production site remains a separate approved deployment step.

## Current milestone

The blog and Help Centre listings are implemented. Three initial educational articles and four app guides were editorially approved on 1 January 2027 and now generate normal static routes. The guides were checked against existing official Android store screenshots, not a live-device walkthrough. Confirm the actual released app's labels, save/repayment flows, version and screenshot suitability before public cutover. Use `draft: false` only for approved entries; set the actual publication/review date upon approval. All pages remain non-indexable until both launch safeguards are enabled.

To review the real layouts and draft content locally, run:

```sh
npm run review:content
```

Open http://127.0.0.1:4325/blog/ or http://127.0.0.1:4325/help/ (use the URL printed by Astro). Press Ctrl+C when finished. The command creates an isolated temporary copy, renders explicitly marked, already-dated drafts only within that copy and serves a noindex build on loopback. It does not change source Markdown, the normal `dist/` or any hosted site. Future dates still stay excluded. It is for owner review only; it is not a deployment command. `npm run review:content -- --check` builds and validates the copy without starting a server.

Both ordinary preview and public builds still exclude drafts. On approval, update the relevant Markdown in a focused PR, amend the date to the actual approval/publication date and explicitly mark it published.

Run `npm run test:content` to exercise synthetic entries in an isolated temporary project. The test builds preview and public-mode variants and verifies draft exclusion, related links, metadata and schema failures. The test fixtures never enter the actual website build.

See `PROJECT.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md` and `ROADMAP.md`.
