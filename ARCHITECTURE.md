# LenDen Notes Web Architecture

**Version:** 1.3 · **Updated:** 31 December 2026 · **Status:** Active

This document describes how to build and extend the website. See `PROJECT.md` for product goals and scope, `DESIGN_SYSTEM.md` for visual rules, and `ROADMAP.md` for implementation status.

## 1. Architecture and boundaries

Astro, static generation by default, native CSS, validated Markdown content collections, and npm with a committed lockfile. The website is product-first, with educational content and help supporting real use. Use minimal client JavaScript and do not add React, server rendering, a CMS or a database without a concrete requirement. Website and mobile app are separate projects.

```text
GitHub → CI validation → Coolify → DigitalOcean static hosting
                                  (production cutover after approval)
```

Use Node 24 throughout local development, CI and production build. `npm ci` installs the same lockfile; the static output lives in `dist/`. The two-stage Dockerfile builds Astro, then serves only static files via Nginx on port 80. No Node runtime, backend or database is needed for the initial website. See DEPLOYMENT.md for protected staging and rollback.

## 2. Repository structure

```text
src/
  assets/                 # Astro-processed screenshots and images (planned)
  config/site.mjs          # Canonical domain, brand metadata, store links, routes
  config/navigation.ts     # Published route and navigation helpers
  components/
    common/               # Container, Section, Button, Card, SectionHeading
    layout/               # Brand, Header, Footer, native mobile navigation
    marketing/            # StoreBadge; product blocks as needed
    seo/                  # SeoHead: reusable SEO and public indexing guard
  content/                # Blog and help Markdown collections
  content.config.ts       # Validated Astro collection schemas/loaders
  layouts/                # Base, Marketing, Reading, Article, Help, Legal
  pages/                  # Static routes and draft-filtered blog/help detail
  styles/                 # tokens, reset, typography, components, global entry
  utils/                  # Content links, dates, SEO
public/                   # Assets with stable direct URLs
scripts/test-content.mjs  # Isolated content integration tests
.github/workflows/        # CI
```

Create directories when real files need them. Astro routes come from `src/pages/`; avoid a client-side SPA router. Components should have narrow responsibilities and use Astro props to support genuine reuse only. `Container` manages horizontal width; `Section` owns vertical rhythm and optional surface colour. Keep global imports in `BaseLayout`; use scoped styles for components. Where caller styles need to target child component output, use explicitly scoped `:global()` selectors or supported prop forwarding, not accidental CSS leakage.

## 3. Layout and navigation

- `BaseLayout`: HTML shell, language and global CSS; delegates title, description, canonical, robots and social metadata to `SeoHead`. Every page must use it directly or through another layout.
- `MarketingLayout`: shared header, skip link, main landmark and footer for product and reading layouts.
- `ReadingLayout`: responsive narrow content, semantic article, title/description, metadata and body slots.
- `ArticleLayout`: title, author/publication/update dates, optional local lead image, body and published related articles.
- `HelpLayout`: last-reviewed date, optional applicable platform/version, body and published related guides.
- `LegalLayout`: readable policies with effective dates. Approved policy wording and migration remain pending.

Primary navigation: Features, How it works, Download; logo leads home. Blog, Help and FAQ now appear in primary navigation; the full menu collapses below 940px. Only link to implemented destinations. The mobile menu uses native details/summary with no client script. Keyboard navigation, mobile menu focus and visible current-page state are expected. Keep route paths and store URLs in shared configuration. `availableRoutes` is an explicit list of implemented static destinations. The common download CTA points to `/download/`. Static directory URLs use trailing slashes consistently in internal links and canonicals; test redirects/legacy URLs at cutover.

## 4. Planned public routes

| Route                       | Purpose                                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------- |
| `/`                         | Product explanation, screenshots, benefits, how it works, trust, FAQ and useful articles |
| `/download`                 | Universal platform hub: Google Play now; iOS only once approved/verified                 |
| `/features`                 | Overview of released features                                                            |
| `/features/[slug]`          | Feature-specific pages only where there is distinct useful content                       |
| `/how-it-works`             | Clear walkthrough using actual released UI                                               |
| `/blog` and `/blog/[slug]`  | Educational content and helpful examples                                                 |
| `/help` and `/help/[slug]`  | App documentation and troubleshooting                                                    |
| `/faq`                      | Genuine questions and concise answers                                                    |
| `/about`                    | Product background and purpose                                                           |
| `/contact`                  | Clear support channel                                                                    |
| `/privacy-policy`, `/terms` | Accurate legal and data practices; owner review before release                           |
| `/404`                      | Useful recovery links                                                                    |

Feature page candidates include due dates, reminders, interest tracking, personal ledgers, multiple currencies and repayments; confirm the released app, then publish only genuinely useful distinct pages.

Generic CTAs link to `/download`. Clearly labelled platform-specific CTAs may link directly to the correct store using the same central configuration, avoiding a needless extra click on mobile. Do not automatically redirect by device, and do not claim the iOS app is live without verification.

## 5. Content system

Local Markdown uses build-time Astro Content Collections in `src/content/blog/` and `src/content/help/`. Both require titles, descriptions and categories, and default to drafts. Blog adds author, publish/update dates and an optional local image with alt text. Help adds a last-reviewed date and optional verified platforms/version; both allow related slugs and an optional approved local raster social image. Dates are ISO calendar strings. A filename is a stable single-segment slug; invalid filenames and unknown frontmatter fields fail validation. Body headings start at H2. Drafts and future dates stay out of generated routes in all modes; related links resolve only against published entries. `getPublishedBlog` and `getPublishedHelp` are the shared source for detail routes, listings and sitemap. The owner-approved initial manuscripts now generate detail routes; future unapproved entries do not. The independent local editorial review command builds a temporary non-indexable copy without changing the source or publication guard. Draft source in this public repo is not confidential. See `CONTENT_GUIDE.md` for publishing instructions.

Initial article ideas: how to keep track of money lent to friends and family, how to remember who owes you money, how to record a partial repayment, and how to organise informal money records without spreadsheets. Verify all app-specific examples against the release.

Git is the content workflow; preview changes and review via pull requests. Only evaluate a CMS when real editing needs exceed this approach.

## 6. SEO, accessibility and performance

- Set the canonical origin using Astro's `site` and shared metadata configuration. `SeoHead` renders title, description, favicon and robots; indexable public pages also receive production-origin canonical and social metadata, optional checked raster images and article dates. Previews omit canonical/social/schema data. The approved brand logo and palette are used in the v0.7 default raster share card; owner review pending. Indexable pages emit structured data and a sitemap derived from the same route/content rules.
- Preview builds are non-indexable by default. Both the committed `siteConfig.search.releaseApproved` flag and `PUBLIC_SITE_MODE=public` must be true for indexing. Legal placeholders and 404 remain excluded. Preview robots disallows crawling and provides no sitemap directive; a crawler blocked by robots may not see noindex. Use an access-controlled staging host, not robots/noindex as privacy protection. See SEO_AND_DISCOVERABILITY.md.
- Provide crawlable static HTML, direct helpful answers, descriptive internal links and clear authorship/review dates. Search or AI visibility is a goal, not a guarantee.
- Aim for excellent Core Web Vitals on representative mobile devices: LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile after launch; strive for LCP under 2 s where practical. Test rather than assume. Prioritise actual imagery, suitable responsive image sizes, reserved dimensions, restrained fonts and little JavaScript.
- Target WCAG 2.2 AA: semantic landmarks, descriptive links, meaningful headings, labelled fields, keyboard focus, contrast, and support reduced motion. Use the design system for concrete visual rules.

## 7. Forms, data and measurement

Use an approved external form service (Formspree is the existing option) only once the endpoint, privacy notice, purpose and confirmation/error flow are reviewed. Do not expose subscriber data, service credentials or mobile financial data. A newsletter and Supabase are future decisions, not prerequisites. Prefer privacy-conscious analytics; decide provider and consent requirements before activating any scripts. Measure store clicks separately from completed installs. Search Console and analytics go live only after the production site is ready.

## 8. Engineering and migration

`npm run verify` runs Astro diagnostics, formatting check, static build and isolated content integration tests; synthetic fixtures never enter the real dist output. CI validates pull requests and main without deployment. Review code and check the browser before merge; development server is not a production test. Keep secrets out of git and public builds. `.env.example` documents non-secret build configuration.

Before replacing Vite, identify every existing external URL (especially the app/store privacy policy links), port the approved policy unchanged unless an update is reviewed, test old paths and fragments, and implement compatibility handling for `/#privacy-policy`. HTTP redirects cannot see fragments; a tiny client-side compatibility handler may be needed. Verify the deployed legacy URL behaviour, waitlist/support flows and current app-store links. Test the new Astro site on a separate preview host, then switch domain only with owner approval and retain rollback to the existing deployment.

Significant decisions belong in `DESIGN_DECISIONS.md`; update the roadmap as milestones pass. See `AGENTS.md` for contributor workflow.

### v0.4 product routes

The four static product routes (`/`, `/features/`, `/how-it-works/`, `/download/`) compose the shared MarketingLayout, Section, Button and Card primitives. AppScreen serves local, dimensioned Android listing images from `public/app/`; FeatureList and DownloadCTA keep reusable presentation consistent. Product pages remain non-indexable via the dual release gate until approved cutover. The common store destinations and route paths remain in site configuration, not hardcoded across templates.

### Trust and support routes (v0.5)

The support pages and 404 use the shared marketing/reading layouts. The footer groups product, support and company links, filtered through available routes. The site configuration holds the public support address and existing app privacy-policy URL. The homepage alone uses a narrowly scoped inline script for the legacy `/#privacy-policy` fragment; its matching footer anchor remains usable without JavaScript. Draft legal outlines are restricted to preview builds. See LEGAL_REVIEW.md for outstanding approval and hosting tests.
