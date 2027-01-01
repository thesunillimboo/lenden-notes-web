# LenDen Notes Web

The official public website for **LenDen Notes** — the easiest way to remember who owes what.

This Astro project is the long-term marketing, download, help and educational content platform for [lendennotes.com](https://lendennotes.com). It replaces the original Vite landing page when the new website is ready. **The current Astro product website is explicitly non-indexable pending release approval; do not deploy it to the production domain.**

## Getting started

Requirements: Git, Node.js 24 (see `.nvmrc`) and npm. If using nvm:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Open the URL printed by Astro. The existing dev server reloads when you save files; start another server only if the first was stopped. Use `Ctrl+C` to stop foreground mode. All commands run from the repository root.

| Command                | Purpose                                                      |
| ---------------------- | ------------------------------------------------------------ |
| `npm ci`               | Install the locked dependencies                              |
| `npm run dev`          | Start the development server                                 |
| `npm run check`        | Run Astro and TypeScript diagnostics                         |
| `npm run format`       | Format project source and docs                               |
| `npm run format:check` | Verify formatting without modifying files                    |
| `npm run build`        | Generate the static website in `dist/`                       |
| `npm run preview`      | Preview the production build locally                         |
| `npm run test:content` | Validate publishing rules and SEO in isolated fixture builds |
| `npm run verify`       | Run diagnostics, formatting, static build and content tests  |

## Structure

```text
src/
  config/            # Shared public metadata and external links
  components/common/ # Reusable layout and UI primitives
  components/layout/ # Shared brand, header, footer
  components/marketing/ # Product screens, feature grids, download CTA and store links
  content/          # Markdown blog and help drafts
  content.config.ts # Validated collections
  layouts/          # Base, Marketing, Reading, Article, Help, Legal
  pages/            # File-based routes
  styles/           # Tokens, reset, typography, shared components, global entry
public/             # Static assets
.github/workflows/  # Pull request and main-branch validation
```

Read [CONTENT_GUIDE.md](CONTENT_GUIDE.md) before adding Markdown. The blog and help detail routes generate only approved, non-future-dated entries; both listings and sitemap use the same publication filter. Draft files are publicly readable in the repository, not published website pages.

## Documentation

| File                                                     | Responsibility                                    |
| -------------------------------------------------------- | ------------------------------------------------- |
| [PROJECT.md](PROJECT.md)                                 | Product context, scope, current state             |
| [ARCHITECTURE.md](ARCHITECTURE.md)                       | Technical structure and conventions               |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)                     | Brand, visual and accessibility rules             |
| [DESIGN_DECISIONS.md](DESIGN_DECISIONS.md)               | Important decision records                        |
| [ROADMAP.md](ROADMAP.md)                                 | Milestones and acceptance criteria                |
| [CONTENT_GUIDE.md](CONTENT_GUIDE.md)                     | Editorial content and publication workflow        |
| [SEO_AND_DISCOVERABILITY.md](SEO_AND_DISCOVERABILITY.md) | Search strategy, technical SEO and release checks |
| [DEVLOG.md](DEVLOG.md)                                   | Development history and actual checks             |
| [AGENTS.md](AGENTS.md)                                   | Contributor and AI coding instructions            |

## Configuration and deployment

The website is statically generated. Public metadata and store links are in `src/config/site.mjs`. No secrets or backend credentials are required at this stage. `PUBLIC_SITE_MODE` defaults to non-indexable preview mode; an approved production deployment requires both the committed `siteConfig.search.releaseApproved: true` and `PUBLIC_SITE_MODE=public`. Until both are satisfied the sitemap is empty and every page remains noindex. See [SEO_AND_DISCOVERABILITY.md](SEO_AND_DISCOVERABILITY.md). See `.env.example`.

Deployment uses GitHub → Coolify → DigitalOcean. The v0.9 Dockerfile builds with Node 24 and serves only `dist/` using Nginx. See [DEPLOYMENT.md](DEPLOYMENT.md), [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) and [SECURITY_REVIEW.md](SECURITY_REVIEW.md). Keep the existing Vite site and privacy policy links working until the Astro release is tested and explicitly approved. Docker/container CI and protected staging must pass before cutover.

## Working on the project

Use focused branches, meaningful Conventional Commits, and a pull request. Review `AGENTS.md` and the roadmap. Run `npm run verify` before opening a PR. Never merge or deploy without owner approval. No license has been granted for reuse of the brand or product assets; public repository visibility is not an open-source license.
