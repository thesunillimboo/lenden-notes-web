# LenDen Notes Web — contributor and agent instructions

## Read first

- `PROJECT.md`: product, scope and release constraints.
- `ARCHITECTURE.md`: technical structure and conventions.
- `DESIGN_SYSTEM.md`: visual and accessibility standards.
- `ROADMAP.md`: current priorities and acceptance criteria.
- `CONTENT_GUIDE.md`: Markdown schemas, editorial approval and publishing rules.
- `DESIGN_DECISIONS.md`: consequential decisions; `DEVLOG.md`: completed work and verification.

## Boundaries

- Work in `thesunillimboo/lenden-notes-web` (Astro), not `lendennotes-website` (legacy Vite) or the mobile app repository unless explicitly requested.
- Keep the legacy website and app/store privacy-policy links working until a tested cutover is approved. Never deploy, change DNS, merge to `main` or modify another repository without approval. Use a focused branch and pull request for substantial changes.
- Preserve the locked brand identity (`#0F766E`), approved logo, and calm, simple visual language. Do not invent capabilities, metrics, reviews, store links or screenshots. Verify claims against the released mobile app rather than the prototype specification alone.
- Keep the website static-first; add client JavaScript, packages, services or a database only for a demonstrated need. No payment, lending or mobile ledger-data processing on this website.
- Store public metadata and links in `src/config/site.mjs`. Use `/download` as the common destination for generic download CTAs; store-specific badges may link directly to verified store URLs from configuration.
- Never commit credentials, subscriber records, user data or service secrets. Draft Markdown is visible in this public repository; drafts are not confidential. Generate listings, detail routes and sitemap from the shared published-content helpers; never raw collection data. `PUBLIC_` environment variables are visible to visitors. Keep preview builds non-indexable; never publish a test page.

## Engineering workflow

1. Read current files and `git status`; preserve unrelated changes.
2. Define the milestone and smallest useful change. Implement with existing tokens, components and layouts; every page must inherit `BaseLayout` directly or indirectly.
3. Use semantic HTML, keyboard access, visible focus, accessible form labels and responsive layouts. Prefer native HTML and scoped CSS, with shared tokens rather than random visual values.
4. Run `npm ci` when dependencies change, then `npm run verify` (includes isolated content tests). For UI changes, inspect mobile/desktop, keyboard navigation and production preview. Do not claim unrun tests passed.
5. Update docs when behaviour, architecture or decisions change; append actual validation results to `DEVLOG.md`. Make focused Conventional Commits and review the diff before pushing.
6. Do not alter deployment or production settings during development. Report blockers and decisions made without owner guidance.

## Development

Use Node 24 (see `.nvmrc`) and npm; commit `package-lock.json` when dependencies change. Use `npm ci` for reproducible installs. Start one dev server per project. In an interactive terminal run `npm run dev` once and leave it running. For automated sessions use Astro background mode when needed:

```sh
npm run astro -- dev --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

## Astro documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
- [TypeScript and checking](https://docs.astro.build/en/guides/typescript/)
