# LenDen Notes Web — release and rollback runbook

Status: v0.9 release candidate. No production or DNS changes have been made. The public release remains blocked pending owner sign-off in RELEASE_CHECKLIST.md. Do not deploy the preview on the existing domain.

## Container architecture

A two-stage Dockerfile uses Node 24 and the lockfile to build Astro, then copies only `dist/` into the official Nginx stable Alpine image. The final image has no Node application, npm packages, source code, credentials or database. Nginx serves directory routes, a custom HTTP 404 (not a SPA fallback), cache revalidation for HTML/stable URLs and long caching for fingerprinted Astro assets. `/healthz` returns plain `ok`. Compression and basic response security headers are configured. Container access logs are disabled; reverse proxy/hosting/error logs may still exist. Confirm actual retention before privacy approval. Base image tags follow patch releases; record resolved image digests and review image advisories before cutover.

The Docker build defaults to `PUBLIC_SITE_MODE=preview`. An attempted public image build fails unless the central release approval flag is true. That flag is an owner-controlled release decision; never enable it just to make a deployment succeed. Astro's independent indexing checks remain in place. Build-time settings require a rebuild, not merely a container restart.

## Local container test (Docker installed)

From the repository root:

```sh
npm ci
npm run verify
docker build --build-arg PUBLIC_SITE_MODE=preview -t lenden-notes-preview .
docker run --rm --name lenden-preview -p 127.0.0.1:8080:80 lenden-notes-preview
```

In another terminal from the root:

```sh
node scripts/smoke-deployment.mjs
```

Open http://127.0.0.1:8080/. Stop the container with Ctrl+C in its terminal. GitHub Actions also builds the preview image and runs this HTTP smoke test without deploying. The v0.9 Nginx configuration was also tested using the official Debian Nginx binary (1.26.3) in an isolated loopback test, substituting only the local port and dist root; Docker image execution remains a distinct CI gate. A local Astro development server or Python static server is not proof that Nginx/container/HTTPS works.

## Coolify preview — separate resource only

Preserve the live Vite resource, image/commit, domains, proxy settings and environment. Create an isolated new application on the existing DigitalOcean server only after confirming spare CPU/memory/disk capacity. Do not point the production domain at it yet. Use the merged v0.9 commit, not the old Vite repository.

| Setting                      | Value                                                    |
| ---------------------------- | -------------------------------------------------------- |
| Repository                   | https://github.com/thesunillimboo/lenden-notes-web       |
| Branch                       | main (after v0.9 PR is merged)                           |
| Build pack                   | Dockerfile                                               |
| Base directory               | /                                                        |
| Dockerfile location          | /Dockerfile                                              |
| Exposed container port       | 80                                                       |
| Build/install/start commands | Use Dockerfile defaults; no Nixpacks or custom npm start |
| Build-time environment       | PUBLIC_SITE_MODE=preview                                 |
| Health check                 | GET /healthz, expected HTTP 200                          |
| Persistent storage           | None                                                     |
| Automatic deployment         | Off until cutover is approved                            |

Do **not** publish an unauthenticated preview URL. Use an access-controlled domain (authentication configured and verified at the proxy before exposing the preview), or test the image through a private loopback bind/SSH tunnel instead. No public host port mapping, arbitrary generated domain, or credentials in Git. Robots and noindex are not access control. If access control is not available in the installed Coolify version, use private Docker testing rather than exposing the staging resource. Coolify UI names vary; consult [Dockerfile deployment docs](https://coolify.io/docs/applications/builds/dockerfile) and [environment variable docs](https://coolify.io/docs/applications/configuration/environment-variables).

For a private server-side Docker preview outside Coolify if necessary, bind only to server loopback (e.g. 127.0.0.1:8080); forward that port with SSH from your Mac. Do not bind 0.0.0.0 or expose a firewall port. Review the exact commands and available port on your server first.

## Pre-cutover and approval

- Run all CI checks, verify the actual preview using the container, check both desktop/mobile, old and new privacy routes, current store links, correct 404 status, response headers, health, HTML/cache and robots/sitemap. Confirm authentication before sharing.
- Complete the legal/operator, app claim/screenshot and dependency advisory checks. Confirm legacy Formspree waitlist handling and retention; do not migrate subscribers or send messages without a separate decision.
- Record the old Coolify resource ID, last good image/commit, configuration, domains and certificate state privately. Backup settings and ensure rollback access; do not delete the old resource. Record new tested image/commit and image digest.
- Confirm both apex and any existing www hostname, HTTPS certificate, DNS and proxy routing. If both resources are on the same server, changing DNS may be unnecessary; do not assume. Prepare domain reattachment in Coolify.
- Only after explicit owner approval, make a separate v1.0 PR with approved legal text, legal approval/effective date and central release flag. Build with `PUBLIC_SITE_MODE=public`. Validate the isolated build's actual sitemap/canonicals. Switch production domain routing only when approved and with rollback ready. Check HTTPS and all critical pages immediately.

## Privacy compatibility and waitlist

- Existing Android listing links to the developer's external privacy page; keep both the exact listing URL (including its double slash) and the normalized URL accessible. The Astro `/privacy-policy/` page links to it; legacy `/#privacy-policy` redirects in-browser, with a matching footer link fallback if JavaScript is disabled.
- Old Vite `/#waitlist` redirects to `/download/#ios-waitlist`. Owner approved reusing the existing Formspree endpoint for new iOS opt-ins only, tagged with platform and consent version. The form is disabled in preview and requires both a public release and legal approval. Do not automatically reuse old records; never copy personal records into this repo. Confirm provider settings, retention and a real owner-controlled test before cutover. Once iOS becomes available, its verified store link replaces the form.
- Keep the mobile app and external policy URL unchanged until separately reviewed.

## Rollback

If HTTPS, health, store/privacy paths, or other critical routes fail, revert the domain/proxy mapping to the recorded Vite resource and last known good image. Restore prior DNS settings only if changed. Confirm old homepage and external privacy policy return expected responses, test actual app/store privacy link, and record the issue. Do not delete or overwrite the old resource until the new site is stable. If an indexable replacement was already exposed, coordinate indexing correction (restore prior working site, avoid accidentally serving preview robots/noindex to production). Never submit a preview sitemap. After a successful verified release, submit the populated production sitemap in Search Console and monitor issues.

No claims of a live deployment or tested Coolify runtime are made by this file.
