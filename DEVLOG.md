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
