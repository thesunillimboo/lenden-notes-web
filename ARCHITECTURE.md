# LenDen Notes Web Architecture

**Version:** 1.2 · **Updated:** 31 December 2026 · **Status:** Active

This document describes how to build and extend the website. See `PROJECT.md` for product goals and scope, `DESIGN_SYSTEM.md` for visual rules, and `ROADMAP.md` for implementation status.

## 1. Architecture and boundaries

Astro, static generation by default, native CSS, Markdown content collections (when introduced), and npm with a committed lockfile. The website is product-first, with educational content and help supporting real use. Use minimal client JavaScript and do not add React, server rendering, a CMS or a database without a concrete requirement. Website and mobile app are separate projects.

```text
GitHub → CI validation → Coolify → DigitalOcean static hosting
                                  (production cutover after approval)
```

Use Node 24 throughout local development, CI and production build. `npm ci` installs the same lockfile; the static output lives in `dist/`. No backend is needed for the initial website.

## 2. Repository structure

```text
src/
  assets/                 # Astro-processed screenshots and images (planned)
  config/site.mjs          # Canonical domain, brand metadata, store links, routes
  config/navigation.ts     # Navigation link type
  components/
    common/               # Container, Section, Button, Card, SectionHeading
    layout/               # Brand, Header, Footer, native mobile navigation
    marketing/            # StoreBadge; product blocks as needed
    seo/                  # Reusable metadata helpers when needed (planned)
  content/                # Blog and help collections (planned)
  content.config.ts       # Astro collection schemas/loaders (planned)
  layouts/                # BaseLayout now; additional layouts when needed
  pages/                  # Public routes
  styles/                 # tokens, reset, typography, global entry
  utils/                  # Reusable helpers only when justified
public/                   # Assets with stable direct URLs
.github/workflows/        # CI
```

Create directories when real files need them. Astro routes come from `src/pages/`; avoid a client-side SPA router. Components should have narrow responsibilities and use Astro props to support genuine reuse only. `Container` manages horizontal width; `Section` owns vertical rhythm and optional surface colour. Keep global imports in `BaseLayout`; use scoped styles for components. Where caller styles need to target child component output, use explicitly scoped `:global()` selectors or supported prop forwarding, not accidental CSS leakage.

## 3. Layout and navigation

- `BaseLayout`: HTML shell, language, global CSS, default metadata, preview indexing guard, favicon. Every page must use it directly or through another layout.
- `MarketingLayout` (planned): shared header, main landmark, footer for product pages.
- `ArticleLayout` (planned): title, author/date, readable body, related content, CTA.
- `HelpLayout` (planned): guide navigation, clear steps, related help and support.
- `LegalLayout` (planned): accessible, readable policies with effective dates.

Primary navigation: Features, Blog, Help, Download; logo leads home. Only link to published routes. The temporary design preview passes real section anchors to Header and Footer; these will be replaced by route destinations as pages are implemented. The mobile menu uses native details/summary with no client script. Keyboard navigation, mobile menu focus and visible current-page state are expected. Keep all route paths and external store URLs in shared configuration where reused.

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

Start with local Markdown files in Astro collections. Add validated schemas when implementing collections, not empty scaffolding. Blog: title, description, publication/review date, author, draft status, category, image and alt text when relevant. Help: title, description, category, last reviewed, applicable platform/version where necessary, related guides and draft status. Use stable slugs and filter drafts out of listing, route generation and sitemap. Make every guide accurate, helpful and actionable. Distinguish product documentation from general education; avoid duplicated thin content or unreviewed financial advice.

Initial article ideas: how to keep track of money lent to friends and family, how to remember who owes you money, how to record a partial repayment, and how to organise informal money records without spreadsheets. Verify all app-specific examples against the release.

Git is the content workflow; preview changes and review via pull requests. Only evaluate a CMS when real editing needs exceed this approach.

## 6. SEO, accessibility and performance

- Set the canonical origin using Astro's `site` configuration. At release implement page-specific title, description, canonical URL, social preview, sitemap and robots rules; use real share images in supported formats and truthful structured data where appropriate.
- Preview builds are non-indexable by default (`PUBLIC_SITE_MODE` unset or `preview`); public indexing is an explicit launch decision. The design preview remains non-indexable even in public mode. `noindex` does not provide access control or prevent people accessing a preview; use a separate protected or unadvertised staging host if needed.
- Provide crawlable static HTML, direct helpful answers, descriptive internal links and clear authorship/review dates. Search or AI visibility is a goal, not a guarantee.
- Aim for excellent Core Web Vitals on representative mobile devices: LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile after launch; strive for LCP under 2 s where practical. Test rather than assume. Prioritise actual imagery, suitable responsive image sizes, reserved dimensions, restrained fonts and little JavaScript.
- Target WCAG 2.2 AA: semantic landmarks, descriptive links, meaningful headings, labelled fields, keyboard focus, contrast, and support reduced motion. Use the design system for concrete visual rules.

## 7. Forms, data and measurement

Use an approved external form service (Formspree is the existing option) only once the endpoint, privacy notice, purpose and confirmation/error flow are reviewed. Do not expose subscriber data, service credentials or mobile financial data. A newsletter and Supabase are future decisions, not prerequisites. Prefer privacy-conscious analytics; decide provider and consent requirements before activating any scripts. Measure store clicks separately from completed installs. Search Console and analytics go live only after the production site is ready.

## 8. Engineering and migration

`npm run verify` runs Astro diagnostics, formatting check and static build. CI validates pull requests and main without deployment. Review code and check the browser before merge; development server is not a production test. Keep secrets out of git and public builds. `.env.example` documents non-secret build configuration.

Before replacing Vite, identify every existing external URL (especially the app/store privacy policy links), port the approved policy unchanged unless an update is reviewed, test old paths and fragments, and implement compatibility handling for `/#privacy-policy`. HTTP redirects cannot see fragments; a tiny client-side compatibility handler may be needed. Verify the deployed legacy URL behaviour, waitlist/support flows and current app-store links. Test the new Astro site on a separate preview host, then switch domain only with owner approval and retain rollback to the existing deployment.

Significant decisions belong in `DESIGN_DECISIONS.md`; update the roadmap as milestones pass. See `AGENTS.md` for contributor workflow.
