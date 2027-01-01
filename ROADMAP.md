# LenDen Notes Web — roadmap

**Current milestone:** v0.9 release candidate and deployment preparation · **Target:** v1.0 production release

The version numbers are project milestones, not released versions. Complete the acceptance criteria before moving to the next milestone. Do not hold back a useful first release for speculative features.

## v0.1 — Phases 1 and 2: documentation and technical foundation

- [x] Existing Astro project, GitHub repository and initial source structure reviewed.
- [x] Read existing project docs, current code and intended product specification.
- [x] Establish clear README, AGENTS, PROJECT, ARCHITECTURE, DESIGN_SYSTEM, DESIGN_DECISIONS, ROADMAP, DEVLOG responsibilities.
- [x] Decide Node line, lockfile, formatting and strict Astro checking; configure scripts.
- [x] Centralise site metadata, download paths and platform links plus preview indexing guard.
- [x] Review ignore rules and document public build configuration.
- [x] Add pull request/main CI validation without deployment.
- [x] Verify locally from a clean install: Astro diagnostics, formatting and static build; preview/indexing guard smoke checks.
- [x] Foundation PR #1 passed CI and was merged.
- [x] Record dependency audit results in DEVLOG; document remaining security review below.
- [ ] Resolve or explicitly review remaining dependency advisories before public launch.

Acceptance: repeatable clean install, diagnostics and formatting pass, static build succeeds, no production changes; CI result verified or explicitly pending.

## v0.2 — Phase 3–4: lean design and UI foundation

- [x] Brand colour and initial CSS tokens, reset, typography, Container established.
- [x] Import the approved logo and favicon unchanged from the legacy website.
- [x] Obtain screenshots from the official Android store listing (owner to reconfirm recency and sample data before launch).
- [x] Review core colour combinations, sizing, focus and reduced-motion styles.
- [x] Build Section, Button/link, Card, SectionHeading, Brand, Header, mobile navigation, Footer, and a configurable store link.
- [x] Compose a non-indexable design preview; verify desktop/mobile and keyboard behaviour.
- [x] v0.2 PR #2 passed CI and was merged.
- [x] Replace the design preview with the real homepage in v0.4.

Acceptance: the same design language composes a small useful page; accessible responsive styles and verified assets.

## v0.3 — Phase 5: layouts and content infrastructure

- [x] Root BaseLayout exists.
- [x] Complete reusable SEO head, MarketingLayout, ReadingLayout, ArticleLayout, HelpLayout and LegalLayout.
- [x] Configure content collections and validated blog/help schemas; drafts and future dates excluded from static detail routes.
- [x] Establish route navigation and content link helpers; only implemented destinations and published related entries.
- [x] Document editorial workflow and validate isolated content builds in CI via npm run verify.
- [x] v0.3 PR #3 passed CI and was merged.

## v0.4–0.5 — Phase 6: core product website

- [x] Homepage with real published Android screenshots and clear benefit/download CTA.
- [x] Download (Google Play, truthful iOS status), features and how-it-works pages.
- [x] About, Contact, FAQ, privacy policy handoff, draft terms and useful 404.
- [ ] Approve website privacy notice and terms; verify legal operator, contact, actual data practices and app policy before cutover. See LEGAL_REVIEW.md.
- [ ] Confirm current mobile release features, screenshot recency and sample data, store URLs, privacy practices and support channels with owner; enable the central release indexing gate only on approved release.

## v0.6 — Phase 7: initial content

- [x] Blog and help listing pages using published-content helpers, linked to shared navigation and detail layouts.
- [x] Three educational articles and four app guides drafted for editorial review, with an isolated local review command.
- [x] Owner editorially approved all seven entries on 1 January 2027; include them in normal builds.
- [ ] Owner confirms screenshot recency and tests the exact app flows before public launch.
- [x] Draft introductory guides for adding a record, repayment and finding due records using official listing screenshots; link to relevant help and product pages. Live-release interaction testing remains pending.
- [x] Support distinct topics rather than dozens of thin pages; feature-specific pages can expand later.

## v0.7 — Phase 8: discoverability

- [x] Reusable SEO head: titles, descriptions, canonical, robots and social metadata with preview guard.
- [x] Page-specific metadata, branded share image for owner review, XML sitemap, robots.txt and truthful structured data.
- [x] Dual indexing gate and tests for preview, unapproved public mode, approved preview and simulated approved public mode.
- [x] Human-first content, visible breadcrumbs, internal links and semantic HTML. Responsive/keyboard smoke checks; full pre-launch accessibility review remains.
- [x] Document search/AI strategy, crawler choices and measurement plan in SEO_AND_DISCOVERABILITY.md; no analytics scripts yet.
- [ ] Owner reviews crawler/analytics/privacy/consent choices; verify public indexing after launch.

## v0.8 — Store and launch polish

- [x] Use the original, recognisable Google Play badge on the homepage and download page.
- [x] Use consistent coming-soon iPhone (iOS) wording on the homepage, download page and FAQ; no unverified App Store link or date.
- [ ] Review store badge presentation and applicable branding requirements before production.

## v0.9–v1.0 — Phase 9: QA, migration and release

- [x] Clean install/check/format/build, responsive and keyboard tests, internal link checks, automated accessibility and representative simulated mobile performance preflight.
- [ ] Verify on actual staged container and representative real devices; field performance after launch.
- [x] Re-run dependency audit and document the residual SVG/DOM parsing advisory chain in SECURITY_REVIEW.md.
- [ ] Resolve or explicitly accept documented risk before production, including actual container base image review.
- [x] Recheck public Android listing and both official privacy URL spellings, legacy fragment and direct privacy route in static preview. iOS still coming soon.
- [ ] Confirm actual app interactions, current screenshots, support/privacy contacts, and privacy URLs through protected Coolify preview and after cutover.
- [x] Create lean Dockerfile/Nginx deployment config, add CI HTTP smoke test, document staging and rollback to Vite.
- [ ] Container CI and actual protected Coolify preview pass; review [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).
- [x] Prepare Facebook link and iOS-only waitlist, gated by public and legal approvals; preserve legacy waitlist fragment.
- [x] Owner approved scope, legal text and public production release on 1 January 2027.
- [ ] Verify actual production mode, domain/HTTPS, smoke test after deploy and submit sitemap to Search Console.
- [ ] Tag v1.0 only after public site passes checks; retire legacy deployment only once safe (retain repo/history).

## After v1.0

Expand help and articles based on actual questions; add iOS store link once verified, release notes, and optional newsletter/contact database if justified. Measure organic discovery and store referrals; avoid promises of rankings, AI citation or installs. Review future feature requests separately from website scope.
