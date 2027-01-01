# LenDen Notes Web — decision records

Record consequential design, product and engineering decisions here. Each entry records context, decision, trade-offs and status. Use a new numbered record to supersede an old one rather than rewriting history. Earlier decisions are recorded retrospectively on 31 December 2026; the original decision dates are not assumed.

## DD-001 — Astro, static-first

**Status:** Accepted (previous agreement, recorded 31 December 2026)

**Context:** The original Vite landing page made multi-page content and privacy routing unnecessarily difficult.

**Decision:** Build the long-term website in the separate Astro repo using native CSS, file-based routing and static HTML. Use minimal JavaScript and no app-wide client framework by default.

**Alternatives/trade-offs:** Vite SPA, Next.js, and WordPress/headless CMS are useful in other contexts, but have more runtime, routing or maintenance overhead for this content-led website. Astro is not a guarantee of search rankings. Existing Vite deployment is retained until safe migration.

## DD-002 — Git-managed content first

**Status:** Accepted (previous agreement, recorded 31 December 2026)

Use Astro Content Collections and Markdown for blog/help, with validation and Git review. No CMS/database initially. This reduces operational costs and supports versioned content, but non-technical editors will need a Git workflow. Revisit when a real editorial workload requires an interface.

## DD-003 — One download configuration

**Status:** Accepted (previous agreement, clarified 31 December 2026)

The universal `/download` page presents supported platforms. All generic CTAs point there; explicit platform-specific store badges may link directly using the same config to reduce conversion friction. Keep App Store unset until verified. Avoid automatic redirects. A central configuration prevents scattered outdated links.

## DD-004 — Locked brand and practical design tokens

**Status:** Accepted (previous agreement, recorded 31 December 2026)

Keep approved artwork and teal `#0F766E`. Prefer neutral surfaces, restrained motion, clear typography, authentic screenshots and reusable CSS tokens. Maintain default 1180px and narrow 720px containers as implemented. Native CSS fits the small team and avoids framework overhead. Do not implement speculative components or dark mode before the launch needs them.

## DD-005 — Existing infrastructure and safe release

**Status:** Accepted (previous agreement, recorded 31 December 2026)

Use existing DigitalOcean/Coolify infrastructure with GitHub as source. Build and test the new site independently; never switch production domain or remove the legacy Vite site until legal URLs, old fragments, download flows and rollback are verified. Avoid extra infrastructure unless justified.

## DD-006 — External forms before a database

**Status:** Accepted (previous agreement, recorded 31 December 2026)

Formspree is the initial option once its privacy/consent and working endpoint are reviewed. Supabase and an email/newsletter service are later options when a demonstrated use case exists. The static marketing website does not collect app ledger data. Website analytics are a future, privacy-reviewed choice.

## DD-007 — Reproducible development and CI

**Status:** Proposed for owner review (31 December 2026)

Use Node 24 as the supported development/build line, commit the npm lockfile, use Astro checks and Prettier, and validate branch changes with a GitHub Actions CI workflow. Do not automatically deploy from CI. This adds small development-tool overhead in exchange for reproducible builds and earlier detection of regressions. A same-major Astro upgrade and compatible dependency updates are preferable to leaving known vulnerable dependencies in place; verify with the lockfile, audit and build. No forced major dependency upgrades.

## DD-008 — Preview by default

**Status:** Proposed for owner review (31 December 2026)

Use a non-indexing preview default and an explicit `PUBLIC_SITE_MODE=public` build setting only for an approved launch. Keep the current test route non-indexable even in public mode. This prevents accidental search indexing if a build is shared, but `noindex` is not access control. A separate staging deployment is still needed for release testing.

## DD-009 — Accessible native UI primitives

**Status:** Proposed for owner review (31 December 2026)

Use a native details/summary mobile menu, a shared skip link, visible keyboard focus, responsive Section spacing, and a text-based store CTA that is omitted if its platform URL is not configured. The header/footer accept existing navigation destinations; the design preview uses local section anchors until the real routes exist. No React, menu library, external font, or new runtime dependency. The preview is non-indexable in all modes. Existing logo and favicon are copied byte-for-byte from the legacy website; actual app screenshots and verified public store availability are required before release. Do not use a fictional interface or imply App Store availability.

## DD-010 — Validated publication and SEO conventions

**Status:** Proposed for owner review (31 December 2026)

Use static Markdown collections with strict schemas, stable filename slugs, mandatory publication/review metadata, and draft-by-default plus future-date filtering in every build mode. Shared helpers supply the detail routes, future listings and related links. This makes accidental publication harder without adding a CMS. Drafts in Git are not private. Explicitly register implemented navigation routes; keep placeholders off the menu.

Use one reusable SEO head. Indexable public pages use trailing-slash canonicals and production-origin social URLs; previews and explicitly non-indexable routes omit canonical/social metadata. This aligns with static directory hosting while leaving legacy privacy URL testing and redirects to the cutover milestone. Optional social images must be real local raster files; omit them rather than advertise an unapproved or missing image. Tests run in an isolated temporary project with synthetic content and never write fixture pages into the actual distribution.

## v0.4 — Product-first pages and platform availability

- Use the actual public Android listing screens, unmodified apart from the store-served size variant, rather than fabricated phone UI. Store them locally with descriptive alt text, explicit dimensions and lazy loading below the fold. Use the released UI as the baseline for copy; the owner must still confirm the screenshots represent the current release and contain suitably anonymised demo data before public launch.
- Keep generic download links on `/download/`, with the verified Google Play link directly available from the homepage and download page. A configured iOS URL automatically adds its store link; no placeholder link or promised launch date while unset.
- Product pages inherit the shared marketing layout and token-based typography, use native semantic HTML, and ship no client JavaScript. Keep explicit noindex until the rest of the site and migration are approved.

## DD-011 — Restrained product surfaces (v0.4.1)

Owner feedback identified the large bright mint panels as insufficiently premium. Keep the locked primary teal and original logo unchanged. Use a warm stone-green neutral and subtle border behind all product screenshots; reserve soft teal for small interaction states. Make the common download panel deep teal, with light text and an inverse white button including a visible light keyboard focus ring. No layout, assets, copy, store destinations, JavaScript or dependency changes.

## DD-012 — Final product CSS pass (v0.4.2)

Owner liked the softer surface in their local preview but reported a download link without its background. The merged v0.4.1 files contain the newer dark panel and inverse button rules; the supplied screenshot appears to mix old scoped rules with the new token values. The exact local cause is unverified. Use a single globally imported components stylesheet for the shared controls and product surfaces (including a visibly filled primary default). Use restrained soft teal for the shared CTA and a solid brand-teal button with white text. Tighten vertical rhythm, balance headings, align action heights, use consistent warm surfaces, prioritise explanatory copy first on mobile, and visually distinguish the available download platform. Retain brand, app assets, text, paths and static-first approach. Check the clean development server as well as the compiled output; restart the local dev server on version changes if cached styles appear stale.

## DD-013 — Trust pages and privacy compatibility (v0.5)

Keep the approved visual system. Add About, Contact and native disclosure FAQ pages, grouped footer navigation and a static 404. Use the published support email until the owner confirms a different inbox. Preserve the existing app policy rather than assert new data practices. Show review-only website privacy and terms outlines in preview mode; never render those drafts in public mode. Keep all new routes explicitly non-indexable until the release gate. The sole client-script exception is an exact legacy homepage fragment redirect, with a visible footer anchor fallback for JavaScript-disabled visitors. No form, database, analytics or new package.

## DD-014 — Content-led outreach and safe editorial review (v0.6)

Keep educational articles separate from app-specific Help Centre guides. Both use the same filtered collection helpers as their detail routes. Display a responsive editorial card grid with natural titles and summaries, group help by category, and use clear backlink/related-content/download/support journeys. Do not invent decorative stock art or fabricated UI; guides reuse existing Android listing screenshots when they are relevant. Keep the approved colour and type system.

Seven initial manuscripts remain explicitly draft until owner editorial approval and live-release workflow confirmation. The local review command builds an isolated, loopback-only, noindex copy without changing source flags or the normal output directory. Empty listings give useful links and stay noindex even in public mode. No CMS, database, JavaScript, dependency or deployment change.

## DD-015 — Honest discoverability and a dual release gate (v0.7)

The owner approved the initial seven manuscripts on 1 January 2027, so normal builds now include them. Public indexing is not authorised. Centralise index eligibility and require both the committed owner-release flag and explicit public-mode environment. Generate static sitemap/robots from the same rules and collection helpers; omit empty, missing, draft, future and non-indexable URLs. Use site-wide brand share imagery rendered from the existing approved logo, page-specific metadata, safe non-executable JSON-LD for actual visible entities and visible detail breadcrumbs. Do not add unverifiable prices, reviews, dates or FAQ/HowTo rich-result promises.

At approved release allow ordinary search crawlers and OAI-SearchBot; provisionally disallow GPTBot training separately pending owner preference. Do not promise search/AI visibility. Use Search Console and Play Console as the initial measurement sources, and defer analytics scripts, consent design and data processing until review. See SEO_AND_DISCOVERABILITY.md and LEGAL_REVIEW.md.

## DD-016 — Official store artwork and upcoming iOS release

**Status:** Accepted direction (1 January 2027); artwork/branding review before public cutover.

Use Google's unmodified English Google Play badge, obtained from https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png (646 × 250 PNG, includes clear space). Serve it locally, retain the existing verified-config destination and accessible link name, and preserve its aspect ratio and colours. See [Google's brand guidance](https://developer.android.com/distribute/marketing-tools/brand-guidelines). For iOS, the owner approved coming-soon messaging rather than an unconfirmed release date or a disabled/fake App Store button. When a public listing is verified, configure its URL centrally and source the appropriate Apple badge.

## DD-017 — Static release image and separate cutover

**Status:** Implemented as v0.9 candidate; production not approved (1 January 2027).

Build with Node 24 and npm ci, then copy only Astro's static output into Nginx stable Alpine. Avoid Nixpacks version drift, public Node runtime and SPA fallback. Serve a real 404, privacy directory redirect, health endpoint, cache policy and basic response headers. Reject an unapproved public Docker build; stage privately and keep the legacy Vite resource and rollback path. CI validates the actual preview image without deploying. Container tag digests, proxy logging, final legal notices, residual vulnerability acceptance, real app checks and actual Coolify/HTTPS remain owner release gates.

## v1.0 candidate — iOS waitlist and Facebook

Reuse the owner-confirmed Formspree endpoint for new, explicitly consented iOS launch notifications. Keep the form on the download page with a homepage link and legacy fragment redirect. The form has no client-side JavaScript, does not collect financial data and is disabled in previews and unapproved builds. A verified iOS store URL will replace it. Add the owner-supplied Facebook URL as a direct footer link and publisher identity reference, without a third-party embed. Separate legal approval and effective date from the release flag; both must be approved before production.
