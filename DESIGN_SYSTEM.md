# LenDen Notes Web Design System

**Version:** 1.5 · **Updated:** 31 December 2026 · **Status:** Active foundation

The goal is clarity, not decoration: a beautiful notebook for everyday money. Calm, premium, trustworthy, human, accessible and practical, not a bank, crypto exchange or accounting dashboard. Product screenshots should explain the app; text should help visitors decide or act. Avoid heavy gradients, glassmorphism, ornamental badges and unnecessary animation.

## Brand and colour

`src/styles/tokens.css` is the source of truth for implemented visual values. Keep the owner's approved logo and locked teal identity. The original logo and favicon are imported unchanged from the legacy website. Use the shared Brand component; do not substitute another logo. Product screenshots from the Android listing are used in v0.4; review their recency before release.

| Role                       | Token                        | Value     |
| -------------------------- | ---------------------------- | --------- |
| Primary action             | `--color-primary`            | `#0F766E` |
| Dark primary               | `--color-primary-dark`       | `#115E59` |
| Soft teal (CTA / accents)  | `--color-primary-soft`       | `#E8F2EF` |
| Product screenshot surface | `--color-product-surface`    | `#F3F4EF` |
| Product surface border     | `--color-product-border`     | `#DFE3DC` |
| Deep brand surface         | `--color-brand-surface`      | `#103F3B` |
| Text on deep brand surface | `--color-brand-surface-text` | `#E2EFEB` |
| Background                 | `--color-background`         | `#F8F9F6` |
| Surface                    | `--color-surface`            | `#FFFFFF` |
| Muted surface              | `--color-surface-muted`      | `#F1F3EF` |
| Border                     | `--color-border`             | `#E1E5DF` |
| Main text                  | `--color-text`               | `#111827` |
| Muted text                 | `--color-text-muted`         | `#4B5563` |
| Secondary text             | `--color-text-soft`          | `#6B7280` |

Neutral colours dominate; teal guides action. Large screenshot panels use a quiet stone-green neutral rather than saturated mint. The shared download CTA uses the restrained soft teal surface with deep teal headings and a solid primary teal button. Keep the deep teal and inverse button tokens for appropriate future dark surfaces. Use a single global components stylesheet for shared buttons, store links, product panels and the CTA. Use status colours with appropriate text, icons or labels, not colour alone. Verify actual foreground/background contrast before release; do not assume every token combination is accessible. A light-only website is the initial scope, with dark mode considered if justified later.

## Typography

Inter preferred, system UI fallback. The current stack declares Inter but does not load it; use the system fallback until a reviewed local font asset is added. Avoid unnecessary font downloads.

Use responsive balanced headings, a slightly tighter section rhythm, and the implemented type tokens: xs 0.75rem, sm 0.875rem, base 1rem, lg 1.125rem, xl 1.25rem, 2xl 1.5rem, 3xl 2rem, 4xl 2.75rem, 5xl 3.75rem. Headings are responsive via `clamp()` in `typography.css`, body line height 1.6. Use one meaningful H1 per page; headings must follow a logical hierarchy. Prioritise legible body text, not excessive compact labels. Plain human language and actual product wording are preferred.

## Layout and spacing

- Implemented spacing scale (`--space-1` through `--space-10`): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
- Default content maximum: 1180px (`--container-width`); reading width: 720px (`--content-width`). `Container` supports both; it centres content and owns horizontal margins (16px mobile, 24px at ≥768px).
- Radius: 8, 12 (controls), 16, 24, 32px or pill (`--radius-*`). Use subtle existing shadows only where needed to separate content; prefer whitespace and borders first.
- `Section` defines compact, default and spacious responsive vertical rhythm. Use a single-column mobile layout first; increase columns only when content fits. Test at phone, tablet and wide desktop sizes and at enlarged text sizes. Breakpoints should respond to content, not assume a specific device.

## Component standards (implemented in v0.2)

| Component         | Responsibility                                                          |
| ----------------- | ----------------------------------------------------------------------- |
| Container         | Width and horizontal alignment (implemented)                            |
| Section           | Vertical spacing and optional surface                                   |
| Button / link     | Primary, secondary, inverse and text actions, correct semantics         |
| Card              | Shared content surface; never an obligatory decoration                  |
| SectionHeading    | Consistent headings when repeated across pages                          |
| Store badge       | Platform-specific text link with accessible name (hide if unconfigured) |
| Header and Footer | Clear navigation; only published destinations                           |

Use button elements for actions, link elements for navigation. Forms need labels, validation, loading/error/success feedback and accessible focus. Provide visible focus and adequately sized targets; 48px minimum for shared actions and navigation. Outline-style icons (Lucide preferred only if required), no icons for decoration alone. Use actual app screenshots with appropriate alt text, anonymised example data and reserved dimensions. Prefer simple, modest illustrations when they clarify a concept; no fictional app dashboards.

## Motion and accessibility

Only subtle state transitions (150ms and 220ms tokens). Respect `prefers-reduced-motion`; no unavoidable autoplay, parallax or large motion. Every component must work with keyboard navigation, sensible focus order and screen readers. Colour contrast and accessibility must be verified, not inferred from style. Test headings, landmarks, labels, links, text zoom and mobile overflow. Target WCAG 2.2 AA.

## Verified colour combinations

WCAG relative-luminance calculation: white on primary 5.47:1; white on dark primary 7.58:1; muted text on the revised background 7.15:1; soft text on white 4.83:1 and background 4.57:1; dark primary on revised soft teal 6.64:1; primary button against the soft teal panel 4.79:1, and deep teal on that panel 10.23:1. White on deep brand surface is 11.69:1, its light supporting text 9.90:1, and dark primary or muted text on the stone-green product surface 6.86:1 and 6.84:1 respectively. The inverse button has a white focus outline on deep teal. Interactive outlined controls use the new darker control border (#64748B), 4.76:1 against white, rather than the lighter decorative border. The dark teal focus ring is visible against white/light surfaces; check new dark surfaces separately. The warning token is not approved for small text on white. These checks are not a complete accessibility audit.

Mobile navigation is a native details/summary disclosure; desktop navigation is exposed at 800px and above. A skip link and 48px minimum shared interactive target size are part of the preview. No JavaScript is shipped by the preview. Android uses the original English Google Play badge PNG from Google, with its colours, proportions and clear space intact. The unconfigured iOS store is represented by plain coming-soon text, not a badge or install link. When the iOS listing is confirmed, source and review the official Apple badge before launch.

## Reading layouts

Blog, help and legal pages share a 720px maximum reading width, responsive heading scale, 1.75 body line height and generous section spacing. The article title is the single page H1; Markdown body headings start at H2. Metadata uses secondary text, links are underlined, lists retain markers, and wide tables/code can scroll within the content area. Keep app version/platform labels only when verified and show publication/review dates accurately. Omit empty related content rather than drawing empty shells.

## Implementation rules

Reuse CSS tokens, scoped styles and existing primitives before inventing abstractions. Keep `global.css` as the entry point for global CSS. Components solve a clear problem; pages assemble components. Do not create a component or dependency just for hypothetical future needs. Update design documentation and tokens together when a visual choice changes; record meaningful rationale in `DESIGN_DECISIONS.md`.
