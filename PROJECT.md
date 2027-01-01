# LenDen Notes Web — project brief

## Purpose

The official public website for LenDen Notes, a lightweight personal ledger for informal lending and borrowing. The app helps people remember who owes what; the website helps visitors understand it, trust it, download it, and learn how to use it.

- **Core promise:** The easiest way to remember who owes what.
- **Tagline:** So you don't have to remember.
- **Audience:** Friends and family, people in Nepal and the diaspora, students, roommates, and anyone keeping simple informal money records.
- **Positioning:** A memory utility and personal lending/borrowing tracker — not a bank, loan provider, payment app, investment tool or accounting platform.
- **Brand:** `#0F766E`; premium, simple, calm, friendly, trustworthy. Use the approved app logo without redrawing it.
- **Canonical domain:** https://lendennotes.com
- **Repository:** https://github.com/thesunillimboo/lenden-notes-web (Astro, public).
- **Legacy repository:** https://github.com/thesunillimboo/lendennotes-website (React/Vite; leave intact during the rebuild).
- **Mobile app:** separate `lenden-notes-app` repository (React Native, Expo, local-first SQLite; no website scope expansion into the app).

## Current status (1 January 2027)

Android was publicly launched; the project record contains the Google Play URL in `src/config/site.mjs`. Verify that listing and all publicly advertised capabilities at release. iOS has been tested; public App Store approval/link is not confirmed here. Do not publish a fabricated store badge or URL. The owner requested “Coming soon to iPhone (iOS)” messaging; no date, download badge or link until the public listing is confirmed.

The original Vite site was deployed previously. Current production deployment/DNS has not been reverified in this session. Its privacy policy is especially important to preserve: the existing source references `/#privacy-policy` (and has a suspect pathname check for a fragment). During migration, test the exact URLs used by app settings and both store listings; fragments require client-side handling, not just a server redirect.

The Astro repo has the technical and UI foundations, approved logo, shared page layouts and SEO metadata, plus validated Markdown blog/help collections. The v0.4 homepage, features, how-it-works and download routes use authentic Android listing screenshots and a verified store URL. They remain explicitly non-indexable pending release approval; draft content remains unpublished. Trust, support, FAQ, legal and 404 routes are implemented; legal approval remains pending. v0.6 includes blog/help indexes and a local editorial preview. On 1 January 2027 the owner approved seven initial manuscripts; v0.7 includes them in normal builds, adds sitemap, robots, structured data and share image, and keeps the dual indexing gate locked. Future drafts remain excluded from normal builds. Actual app flow and privacy review remain release gates.

## Website v1.0 scope

- Product-focused homepage with genuine current app screens and a clear download path.
- Features, how it works, download, about, contact, FAQ and legal pages.
- Static Markdown-based blog and help centre, starting with a small set of useful, reviewed guides.
- Central platform links, accessible interactions, responsive design, technical SEO, privacy-conscious measurement, and a safe production migration.
- Explain lending/borrowing as record keeping, use concrete examples, and verify every feature and privacy statement against the released app.

## Out of scope for v1.0

- Website accounts, web ledger, payment processing, synced financial data, backend API, or a database by default.
- Full CMS, newsletter infrastructure, cloud backup or app features unless separately approved and confirmed.
- Ads, aggressive marketing, fake testimonials, unverified numbers, and promises of search rankings or AI recommendations.
- Large speculative component libraries and unnecessary client-side frameworks.

## Product source of truth

The LenDen Notes Master Product Specification v3 records the intended MVP, including local-first storage, optional reminders/due dates, personal ledgers, repayment records, multiple currencies and optional interest. It is a planning source, not proof that all features shipped. Use the current release and official store listings to verify details before publishing. Keep private specification and user records out of this public repository.

## Success and measurement

Primary outcome: meaningful store clicks and eventual app installs where attribution is available. Measure website-to-store click-through separately from installs (a click is not an install). Track useful search impressions, successful help journeys, and download conversion; collect minimal personal data. Review performance, accessibility, content accuracy and traffic together, not vanity metrics alone.

See `ROADMAP.md` for release gates, `ARCHITECTURE.md` for implementation, and `DESIGN_SYSTEM.md` for visual standards.
