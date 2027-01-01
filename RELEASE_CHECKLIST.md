# v1.0 — production release decision

On 1 January 2027 the owner explicitly approved the release, the website privacy notice and terms, the proposed retention periods and the documented residual build-time risks, and requested GitHub changes without further approval prompts. Release approval does not itself establish that every operational check was performed.

## Approved scope

- Public Astro website, Google Play download, product pages, blog, help centre and Facebook link.
- Existing active Formspree endpoint for new iOS launch opt-ins only; one notification, no general marketing, no older list migration. Delete new submissions within 30 days after launch notification or closure, promptly on withdrawal. Retain support correspondence up to 12 months after resolution, subject to necessary legal exceptions.
- Website controller: Sunil Kumar Limbu (NepaliFx), UK; support and privacy contact: fxnepali@gmail.com.
- No analytics, ads, tracking scripts, accounts or ledger data. Preserve existing mobile app policy URL.
- Public indexing and OAI-SearchBot permitted; GPTBot training remains blocked.
- Accept the documented residual build-time advisories for the static-only deployment; keep monitoring upstream fixes.
- Approved legal notice and effective date in site config. The Docker guard remains in place; preview mode remains non-indexable and does not collect submissions.

## Verification record

- Previous main commit `56e296c` passed GitHub Website CI (run 24).
- Local release verification: see DEVLOG.md.
- The current Coolify resource was observed configured for lendennotes.com; the public URL returned “no available server” before release. Verify successful deployment, HTTPS, actual routes and rollback availability after deploying.
- Provider public security and data processing documents were reviewed. Account-specific Formspree settings/UK transfer arrangements, actual hosting/proxy log retention and deletion practice have not been independently inspected. Maintain accurate provider settings and verify them operationally; refer to LEGAL_REVIEW.md.
- Current app interactions, independently verified sample data and mobile app privacy correspondence remain future validation work, not claims of completed testing.
- Real owner-controlled Formspree test submission and receipt, Search Console sitemap submission, and production verification are not implied by code approval. Keep the old deployment/history available for rollback where possible.
