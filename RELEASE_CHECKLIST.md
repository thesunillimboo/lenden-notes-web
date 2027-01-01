# v0.9 → v1.0 — release decision

The owner approved the v0.8 design. That is not approval to publish the new website, legal text or a new app release. Keep the existing Vite website live. This checklist is the launch gate, not a marketing policy.

| Check                                                          | Status                                                                |
| -------------------------------------------------------------- | --------------------------------------------------------------------- |
| Normal locked build and automated content checks               | See DEVLOG                                                            |
| Desktop/mobile/accessibility preflight                         | See DEVLOG                                                            |
| Current public Google Play listing and external privacy policy | Verified reachable 1 January 2027; app interaction not tested         |
| Dockerfile, Nginx configuration and HTTP smoke test            | Prepared; actual container CI and protected Coolify preview must pass |
| Security advisories                                            | Reviewed, residual risk not accepted yet; see SECURITY_REVIEW.md      |
| Owner approvals below                                          | Pending                                                               |
| Production cutover and HTTPS/rollback drill                    | Pending owner approval                                                |
| Search Console and indexing                                    | Pending v1.0                                                          |

## Owner confirmation required before launch

- [x] Owner confirmed Sunil Kumar Limbu (NepaliFx), with `fxnepali@gmail.com` for website privacy and app support. Confirm any further required controller contact details before final approval.
- [ ] Confirm the Android release actually matches all seven reviewed guides and screenshots, especially reminders, repayments, currencies and interest; confirm example names/amounts are fictional or safe to publish. iOS is coming soon; do not activate a store link without public verification.
- [ ] Confirm website logs at Coolify/proxy/DigitalOcean, retention, access/recipients/transfers, how correspondence is handled, user rights/contact, and existing Formspree waitlist data retention/deletion. The v1.0 candidate adds a separately gated iOS-only Formspree waitlist. No website accounts, analytics, tracking scripts or newsletter. Decide whether to introduce analytics later, after privacy/consent review.
- [x] Owner approved reuse of the active Formspree endpoint for new iOS sign-ups only, with consent, withdrawal and one launch email. Do not reuse earlier signups automatically.
- [ ] Approve final website privacy notice and terms with accurate effective dates, and review the existing app policy/disclosures against the shipped release. Existing app privacy text is not rewritten automatically. Seek qualified advice where appropriate. See LEGAL_REVIEW.md.
- [ ] Review official store badge presentation/branding permissions. Confirm social share image, OAI-SearchBot enabled at launch and GPTBot training disabled unless owner chooses otherwise.
- [ ] Review residual build-time advisories, container base image security and proposed mitigations, resolve or explicitly accept documented residual risk before v1.0.
- [ ] Approve protected staging, verify launch/rollback steps, current domain mapping and all production destinations, then explicitly approve cutover and search indexing.

After these approvals, write the final policy text and set both the release and legal notice approval flags and effective date in a separate v1.0 PR. Only after approval set the production build mode and deploy.
