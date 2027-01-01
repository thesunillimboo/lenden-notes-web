# LenDen Notes Web Devlog

## Day 1 — Astro Foundation

### Completed

- Created new Astro project.
- Set up base folder structure.
- Added BaseLayout.
- Added global stylesheet.
- Created initial homepage placeholder.
- Connected project to GitHub.

### Next

- Define full website architecture.
- Define layouts and component system.
- Plan content collections.
- Plan SEO structure.

## Day 2 — Project Foundation

### Completed

- Created website architecture blueprint
- Created design system specification
- Created design decisions log
- Introduced design token system
- Structured global styling architecture
- Established documentation workflow
- Defined long-term engineering standards

### Next

- Build CSS reset
- Define typography system
- Create reusable layout components
- Build navigation

## 31 December 2026 — Restart: v0.1 foundation (Phases 1 and 2)

- Inspected the last July commit (`b387ea1`), which contains a responsive Container and temporary homepage test, and confirmed that a clean baseline install and Astro build succeeded on Node 24.24.0.
- Reviewed the product specification and reconciled the project documents. Replaced starter README, expanded existing AGENTS instructions (CLAUDE is its symlink), created PROJECT and ROADMAP, and populated the previously empty decision log.
- Configured Node 24, strict Astro diagnostics, Prettier formatting, CI validation, environment ignore rules, and central public site/store configuration. Set Astro's canonical site and static output. Removed the duplicate token import, retained the component test, fixed its scoped test colours and explicitly made it non-indexable; preview mode is the default.
- Reviewed dependency security: initial production-dependency audit reported 16 findings (2 critical, 12 high, 2 moderate). Updated Astro 7.0.6 to 7.5.7 within the same major and refreshed compatible dependencies (Vite 8.1.3 to 8.4.6). Added local development dependencies for checking and formatting. Follow-up full audit reported 5 findings (0 critical, 2 high, 3 moderate), in the Astro/SVGO/CSS selector/DOM utility dependency chain. The automated suggested fix would downgrade Astro to 5.15.9 across major versions; not applied. Re-audit and review/resolve residual risk before public release; do not process untrusted SVG or HTML during build.
- Verified again from a clean `npm ci`: `npm run verify` passed (Astro check: 0 errors, 0 warnings, 0 hints; Prettier check passed; static build produced `dist/index.html`). Inspected generated HTML to confirm default preview noindex, test content and favicon; a separate `PUBLIC_SITE_MODE=public` build also kept the test route noindex. Restored the preview build. Git diff whitespace check passed. GitHub Actions execution remains to be verified. The foundation is not a public launch; no changes made to Vite, app, domain, or hosting. Preserve and verify the legacy privacy fragment during eventual cutover.

### Next

Review the foundation branch and CI result, merge only after approval, then build the core UI system and real website pages. Verify app/store capabilities and approved assets before public marketing.

## 31 December 2026 — v0.2 design and UI foundation (Phases 3 and 4)

- Confirmed PR #1 was merged on main at `f51580c` after passing CI; branched from the merged foundation.
- Copied original `logo.svg` and `favicon.svg` unchanged from the legacy website at `96fdf4262d355facdb653da968730625212bcec5`; removed the Astro starter ICO. The approved SVG wrappers contain the original embedded PNG artwork. No changes to the old repository or artwork.
- Implemented Section, Button, Card, SectionHeading, Brand, Header, Footer, StoreBadge, and navigation link type. Replaced the container test with a small meaningful non-indexable design preview using actual section anchors. Native mobile disclosure, skip link, keyboard focus, reduced motion, responsive spacing and minimum target size; platform store links come from site config, with iOS hidden while unset. No dependencies added.
- Reviewed core foreground/background contrast (see DESIGN_SYSTEM). Actual app screenshots, official store badge artwork review and final store listing validation are still pending.
- Verification: `npm run verify` passed (15 checked files; zero errors, warnings or hints; formatting and static build passed). Browser smoke tests on the compiled static preview in headless Chromium at 320, 375, 768, 800 and 1440 CSS pixels found no horizontal overflow, missing anchor targets, failed logo images, page errors or shipped JavaScript. Verified one H1, preview noindex, Google Play URL presence, desktop/mobile navigation visibility, keyboard skip link, Enter/Space menu toggle and focus traversal. Visually inspected desktop and mobile screenshots and refined the open mobile menu. Confirmed the preview is still non-indexable in an explicit public-mode build. These smoke tests are not full WCAG, real-device or store availability verification. CI to be checked after PR creation.

## 31 December 2026 — v0.3 layouts and content infrastructure (Phase 5)

- Confirmed merged v0.2 PR #2 at main commit `43276e7`; started the content branch there. Existing brand, design preview and store configuration retained.
- Refactored HTML metadata into SeoHead and added MarketingLayout, ReadingLayout, ArticleLayout, HelpLayout and LegalLayout. All compose the shared BaseLayout with semantic main/skip links, responsive reading typography and site-wide navigation. Indexable public pages use production-origin slash canonicals, social metadata and article dates; preview/noindex pages do not emit canonical/social tags. Optional raster share assets must exist locally.
- Added central route availability and navigation helpers. Added validated Markdown collections, with stable filename IDs, strict frontmatter, draft-by-default, date filtering, static detail routes and published-only related links. Added two draft outlines and CONTENT_GUIDE; these are not reviewed or published content. Listing routes, actual policy content and production homepage remain planned.
- Added isolated build integration tests to `npm run verify` and CI. Added Node 24 TypeScript declarations (`@types/node` and its types-only dependency) to check build-time filesystem validation; no new runtime dependency.
- Verification after clean `npm ci`: `npm run verify` passed (29 files checked, zero errors/warnings/hints, formatting, static build, and integration tests). Synthetic preview/public fixtures verified blog/help/related links, default draft and explicit draft exclusion, future publish/update/review filtering, optional local article image, SEO/social metadata, noindex exceptions, one H1/main and valid internal destinations. Negative tests rejected invalid date order, duplicate H1 and missing local social image. Verified actual public-mode output still contains only the noindex design homepage, no draft/fixture pages; restored preview build. Git diff check passed.
- Headless Chromium smoke tests on isolated compiled fixtures at 320, 375, 768 and 1440 CSS pixels: marketing/article/help/legal pages each passed no-overflow, logo loading, one H1/main, no shipped JS, skip-link focus and mobile keyboard disclosure checks. Inspected desktop/mobile reading layouts. This is not a full device or accessibility audit. The earlier dependency security review remains a release gate. No app, legacy site, production deployment or DNS changes.

### Next

Review the v0.3 branch and CI, then build the actual product pages (v0.4–0.5), review current app screenshots, store availability and policy content, and publish reviewed blog/help entries in v0.6.

## 31 December 2026 — v0.4 core product pages (Phase 6, part 1)

- Started from merged v0.3 PR #3 at `fd7f74e`. Replaced the design preview with the real product homepage and added `/features/`, `/how-it-works/` and `/download/`. Updated shared navigation to link only to available pages, with the permanent download route.
- Reviewed the [official Android listing](https://play.google.com/store/apps/details?id=com.nepalifx.lendennotes) on 31 December 2026. The published listing supports the core capabilities described in the new pages. Downloaded the store-served 498 × 1080 source images of overview, personal ledger, due dates and new record screens unchanged into `public/app/` (approximately 325 KiB total). No fabricated screenshots; the owner should reconfirm release recency and sample records before public deployment. iOS remains unconfirmed. No unsupported promises about encryption, cloud sync, availability or payments.
- Page-specific titles/descriptions, shared FeatureList, AppScreen and DownloadCTA, direct Android store CTA, platform-aware download page, and a clearly labelled illustrative repayment example. No new project dependencies, client JavaScript, CMS or database. The four pages retain explicit noindex pending launch and policy review.
- Verification: `npm run verify` passed (35 files checked, zero errors/warnings/hints; format, static build of four product routes and isolated preview/public integration tests). Tests cover navigation, store links, noindex exceptions, local screen files, existing editorial draft/date rules and SEO. Compiled static pages passed Chromium smoke checks at 320, 375, 768, 800 and 1440 CSS pixels for overflow, image decode, valid internal destinations, one H1/main, no scripts, preview robots, Android destination, skip link and keyboard mobile menu. Inspected mobile and desktop screenshots. This is not a full WCAG or real-device audit; remaining dependency audit and owner review remain release gates.
- Planned next: v0.5 trust/support/FAQ/legal/404, with particular care for the existing privacy policy URLs. No app, legacy Vite, production domain, DNS or Coolify changes.

## 31 December 2026 — v0.4.1 premium colour refinement

- Started from merged PR #4 (`c34157c`). Responded to owner feedback on the oversized bright mint surfaces: warm stone-green screenshot panels (`#F3F4EF`) with a subtle border, deep teal download panel (`#103F3B`) with white heading and button, lighter supporting text, and a restrained soft teal interaction token. The approved brand primary `#0F766E`, logo, screenshots, destinations and product content are unchanged.
- `npm run verify` passed (Astro diagnostics, formatting, four static routes and isolated content/SEO tests). Computed WCAG contrast: white on deep teal 11.69:1, light supporting text 9.90:1, dark primary on stone 6.86:1 and muted text on stone 6.84:1. Compiled Chromium checks at 320, 375, 768, 800 and 1440px passed on all four routes for horizontal overflow, noindex and no client scripts, correct panel colours, CTA destination and inverse keyboard focus. Visually reviewed desktop and mobile homepage/CTA. No dependency, deployment or legacy website changes.

## 31 December 2026 — v0.4.2 final CSS refinement

- Started from merged PR #5 (`73de5d9`). The owner reported the download CTA looked like plain text on their local soft-teal panel. Verified the merged repository actually contained the dark CTA and white inverse button; the screenshot appears to show mixed old/new scoped CSS, but the local cause was not directly reproduced.
- Consolidated Button, StoreBadge, product-panel and download CTA CSS into `src/styles/components.css`, loaded through the shared global entry. Default action is visibly filled brand teal with white lettering; shared CTA intentionally keeps the owner's preferred quiet light surface. Added fixture-build assertions that the primary CTA markup and its compiled CSS are both present.
- Tightened responsive typography and spacing, unified warm neutral surfaces and borders, aligned control heights with 48px minimum shared targets, reduced phone frame proportions slightly, put product explanation before the corresponding image on mobile, added full-width narrow-screen hero and download actions, and highlighted available platform downloads. No content, logo, store URL, dependency or deployment changes.
- `npm run verify` passed (35 source files; zero diagnostics; formatting, four static routes, isolated publication/SEO and CTA/CSS checks). Computed contrast: white on brand teal 5.47:1, primary against CTA surface 4.79:1, dark heading on CTA 10.23:1, muted CTA text 6.61:1. Headless Chromium tested all four routes at 320, 375, 768, 800, 1440 and 1920px on both a clean Astro development server and static build: no horizontal overflow, loaded screenshots, one H1/main, preview noindex, filled and secondary controls, expected surfaces, keyboard skip link/mobile disclosure, CTA hover/focus/destination, and no scripts in static output. After the narrow-screen hero alignment improvement, repeated the 320/375px tests in both modes including equal action widths. Visually inspected desktop pages and mobile homepage/download/CTA. These are smoke checks, not a full WCAG or real-device audit.
- Next milestone remains v0.5 credibility and support/legal pages. The owner should stop the existing local dev server once, pull the merged changes, restart and hard-refresh to rule out stale development CSS. No production deployment or merge performed.

## 31 December 2026 — v0.5 trust and support

- Started from merged v0.4.2 PR #6. Added About, Contact, FAQ, privacy-policy, terms and static 404 pages using the approved tokens and layout system. Added FAQ to the header and grouped footer destinations. The support and existing app policy URLs are centralised; the FAQ uses accessible native disclosures. No packages, forms, analytics, database or deployment changes.
- Preserved the official published app privacy policy linked from Google Play and used its public listing's support address. The original website's legacy fragment now redirects to the new policy route; the matching footer link works without JavaScript. Draft website privacy and terms outlines are visible only in preview mode. LEGAL_REVIEW.md documents owner approvals and actual hosting/404/compatibility checks still required before release.
- Verification: npm run verify passed (41 source files, zero errors/warnings/hints, formatting, ten static routes, isolated preview/public content/SEO tests). New tests cover support navigation, noindex, exact fragment compatibility script, existing policy and contact links, draft legal suppression in public mode and 404 output.
- Headless Chromium checked all ten compiled routes at 320, 375, 768, 800, 900 and 1440 px (60 route/viewport checks): no horizontal overflow, one main/H1, noindex, keyboard skip link, mobile navigation and FAQ toggles, official links, exact privacy redirect, unaffected skip fragment and working no-JS fallback. Visually inspected the FAQ, Contact, Privacy and 404 at representative sizes; aligned the footer identity to the top. These are smoke tests, not a real-device/full accessibility audit; custom HTTP 404 behaviour on Coolify remains untested.
- Next: v0.6 initial blog and help content, following the editorial workflow and release-specific UI verification. No changes to the existing live Vite or mobile app.

## 1 January 2027 — v0.6 Blog and Help Centre

- Started from merged v0.5 PR #7 (`6958d03`), maintaining the existing brand, legal compatibility and release guard. Added real `/blog/` and `/help/` listings with published-only content cards, alphabetical help categories (Getting started first), article dates, title/description metadata, and noindex empty states. Shared detail layouts now provide backlinks, filtered related articles/guides and download or support actions. The homepage shows up to three published articles only; the header, footer, how-it-works, FAQ and contact journeys link to the new hubs. Responsive header collapses below 940px to fit the additional links.
- Wrote three distinct educational manuscripts and four help guides with real existing Android store screenshots. Reviewed the visible form, Home, personal ledger and Who's Due labels against these assets. No current-release device interaction, screenshot recency or exact app version was verified; retain draft flags and provisional dates until owner editorial and app workflow review. No invented user data, app features or marketing claims.
- Added `npm run review:content`: an isolated temporary copy for explicitly flagged, already-dated drafts, forced non-indexable and served on loopback for local review. The foreground preview uses Astro's ignore-lock flag to avoid automatic backgrounding and cleans up when stopped; no changes to the real Markdown, normal dist, or deployment. The check-only mode is included in verify. Ordinary preview/public builds still filter drafts and future dates; the review output must never be deployed.
- Verification: `npm run verify` passed (46 source files, zero errors/warnings/hints, Prettier, 12 ordinary static pages, isolated content/SEO/route tests, and isolated review build of 19 pages including seven drafts). Added published listing checks, home article links, backlinks, draft exclusion, noindex/SEO and review image/internal-link validation. Chromium inspected 13 changed or representative routes at 320, 375, 768, 939, 940 and 1440px (78 layout checks), with no overflow, one H1/main, decoded images, noindex, keyboard mobile navigation/skip link, card click/keyboard journeys, help related links and the legacy privacy redirect. Visually inspected populated blog/help indexes and representative detail pages on desktop and mobile. The review server stopped and its temporary directory was removed. Not a full real-device accessibility audit.
- Next: owner review and publication of approved entries, then v0.7 search/AI discoverability foundations. No dependencies, new client-side JavaScript, CMS, database, production, domain or Coolify changes.

## 1 January 2027 — v0.7 search and AI discoverability

- Started from merged v0.6 PR #8 (`0aae85e`). Owner editorially approved the seven dated manuscripts; removed their draft flags so all three articles and four guides render in normal builds. Current Android app interaction, screenshot/version recency and sample-data checks remain required before public launch.
- Added a dual release gate: committed `siteConfig.search.releaseApproved` (false by default) and `PUBLIC_SITE_MODE=public`. Only an approved public build emits indexable metadata, canonical URLs, social cards, JSON-LD, a populated sitemap and permissive crawler rules. All locked builds retain noindex, robots disallow and an empty sitemap; previews must also be access-controlled. Existing legal drafts and 404 remain excluded. Sitemap uses the same published-content helpers and eligible static routes.
- Added the branded 1200 × 630 PNG share image using the unchanged approved logo and palette (owner review pending), unique product metadata, visible article/help breadcrumbs, and truthful WebSite, Organization, SoftwareApplication, WebPage/CollectionPage, BlogPosting and BreadcrumbList data. No fabricated reviews, prices, offers or rich-result promises. Proposed crawler choice permits OAI-SearchBot at launch while blocking GPTBot for training; owner can review this independent setting. Documented the search, AI-discovery and measurement approach in SEO_AND_DISCOVERABILITY.md. No new dependencies, analytics, CMS or database.
- Verification: `npm run verify` passed (50 checked files, zero errors/warnings/hints, formatting, 19 normal HTML pages, isolated integration tests for all four release-gate combinations and invalid content, and isolated review build with zero remaining drafts). An additional isolated simulation with the actual content and both switches enabled verified 16 unique indexable sitemap destinations, matching canonicals, metadata and parseable JSON-LD, and noindex on three excluded pages. The temporary build was removed; the real release flag stayed false.
- Chromium checked all 19 compiled HTML routes at 320, 375, 940 and 1440px (76 route/viewport checks), with no overflow, one H1/main, decoded images and preview noindex; checked keyboard skip link, breadcrumbs, published listing cards, legacy privacy redirect, social image and crawler endpoints. Visually inspected mobile and desktop guide layouts. Not a full accessibility, real-device, search-indexing or store-link audit.
- Next: v0.9 prelaunch QA, legal and dependency review, live-app/store and privacy-route verification, review share asset/crawler choices, protected Coolify staging and rollback plan. No production, legacy website, app, DNS or Coolify changes.

## 1 January 2027 — v0.8 store and launch polish

- Started from the exact tree merged in v0.7 PR #9 (main `3dd1c94`). Replaced the text-only Android CTA on home and download with the original Google Play badge served locally (4.9 KB PNG, original 646 × 250 dimensions and clear space). Preserved the central store URL, accessible link name and keyboard focus; no asset recolouring or distortion. Google branding review remains a prelaunch item.
- Added owner-approved coming-soon iPhone (iOS) copy to home, download and FAQ. No release date or App Store URL invented; the existing conditional store rendering and Android-only structured data stay intact. No new dependencies or deployment changes.
- `npm run verify` passed (50 files, zero errors/warnings/hints, formatting, 19 HTML routes, all positive/negative content and release-gate integration tests, review build). Chromium checked home, download and FAQ at 320, 375, 480, 680, 800, 940 and 1440px (21 layout checks); no overflow, correct badge load/aspect/destination, keyboard focus, iOS status/no false link and preview noindex. Visually inspected mobile and desktop home/download. The external stores and live mobile app were not retested.
- Next: v0.9 pre-launch QA, legal/privacy, dependency review, protected deployment and rollback plan. Public indexing stays locked and the legacy site remains untouched.

## 1 January 2027 — v0.9 release candidate

- Started from exact merged v0.8 tree, PR #10 (main `bcc9298`); owner approved local presentation. Implemented Node 24 → Nginx static multi-stage Dockerfile, ignored local credentials and build artifacts, added deployment guard (preview accepted; unapproved public mode rejected), health endpoint, real HTTP 404, relative directory redirect, cache rules, compression and basic security headers. CI builds and runs the preview image on loopback without deploying. No source or runtime npm packages in the final image. Added DEPLOYMENT.md, RELEASE_CHECKLIST.md and SECURITY_REVIEW.md; updated legal, roadmap, architecture and README. No changes to the product UI, app, live Vite, DNS or Coolify.
- Clean npm ci and npm run verify passed (52 source files checked, zero errors/warnings/hints, 19 HTML pages, all four SEO release-mode checks, negative content tests and isolated editorial review). Chromium static preview: 114 route/viewport checks across 19 routes at 320, 375, 768, 939, 940 and 1440px; one H1/main, no overflow, decoded images, noindex, 45 internal link/asset/fragment destinations, keyboard skip link and JS/no-JS legacy privacy journey. Axe-core automated WCAG 2/2.1/2.2 A/AA tag scan at 375 and 1440px across 19 routes: 38 scans, zero detected violations; not full accessibility certification or real-device testing.
- Local throttled Chromium (375 × 812, 150ms latency, 1.6 Mbps down, 4× CPU, three runs each, static loopback HTTP): median approximate LCP home 1.11s, download 0.86s, selected blog 0.78s, help 1.18s; observed CLS 0 across those runs. These are lab observations, not field data or Lighthouse scores; INP not measured. Total dist around 1.1 MiB.
- Local actual Nginx 1.26.3 syntax test and HTTP smoke test passed with only port/root substituted for the non-container environment: 19 HTML responses, 27 distinct internal path destinations, real missing route/asset/source 404, relative privacy redirect, health, cache and security headers. Docker CLI was unavailable locally; actual container job will run in GitHub Actions. Coolify staging/HTTPS and rollback drill remain pending.
- Rechecked Google Play listing (HTTP 200, LenDen Notes, NepaliFx, support email and published features; listing last update 8 June 2026) and exact double-slash plus normalized external policy URLs (HTTP 200, identical content). Live Vite homepage returned 200 but direct /privacy-policy/ returned 404. Existing app policy uses future-looking wording and a different privacy inbox: reconcile with actual release and owner before final legal approval. iOS remains upcoming, do not invent availability. No live-device or real support inbox test.
- Both clean npm audit and npm audit --omit=dev found 5 affected packages (2 high, 3 moderate, 0 critical). Recommended force fix is Astro major downgrade, not applied; upstream patch metadata still shows affected SVGO chain. Documented reduced runtime exposure of static-only image and residual build-time risk; no owner acceptance yet. Review dependencies and actual image digests before v1.0. No new project packages.
- Next: review PR and CI, private Coolify staging and owner sign-off on actual app flows, privacy/operator/contact/legacy waitlist, store branding, crawler choices, security and cutover. Publish only in separate approved v1.0 release.

## 1 January 2027 — v1.0 candidate: iOS waitlist and Facebook

- Based on merged v0.9 main (`4ef58f0`). Owner confirmed Sunil Kumar Limbu (NepaliFx), `fxnepali@gmail.com` for support and privacy, and reuse of the existing active Formspree endpoint for **new** iOS launch opt-ins only. Added Facebook footer link and publisher sameAs, native email/consent form on the download page, homepage link and legacy waitlist fragment redirect. No historical subscriber records copied, no analytics, no new dependencies, no client submission script. Formspree handles the submission confirmation; a verified iOS store link replaces the waitlist once available.
- Added draft website privacy notice and terms for owner review, preserving the published external app policy. Public Docker deployment still requires release approval, and now also requires notice approval and a real effective date; preview forms are disabled and have no external form action. Final privacy wording, provider/logging/retention facts, residual security risk acceptance and cutover approvals remain pending.
- Verification: `npm run verify` passed (53 files, zero errors/warnings/hints, formatting, 19 static pages, isolated content/SEO tests including disabled preview and approved-public form markup, and draft review build). Preview guard accepted and unapproved public guard rejected locally. Inspecting the generated form confirmed its disabled controls and no Formspree action in preview. Browser binary unavailable in this execution environment; responsive/keyboard review and an owner-controlled real Formspree submission have not been performed. No production, DNS or Coolify changes.

## 1 January 2027 — v1.0 public release approval

- Owner approved all release decisions, including the active iOS waitlist, retention policy and documented remaining build-time dependency risks. Enabled release and legal flags with effective date 2027-01-01. Finalised website notice with retention periods, US Formspree hosting and provider transfer information; preserved existing mobile app policy and Facebook/store configuration. No dependencies changed; no new analytics, database or migration of old opt-ins.
- `npm run verify` passed (53 checked files, zero errors/warnings/hints, formatting, 19-page preview build, all isolated content/SEO/form tests and review build). Public Docker guard accepted; actual local public build passed (19 pages) and generated 16 canonical sitemap URLs, correct crawler rules, active Formspree form with required unchecked consent, and dated privacy notice/terms. No real submission was made. No claims of live deployment, provider-account inspection, proxy retention validation or full legal/security certification.
