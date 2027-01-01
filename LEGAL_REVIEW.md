# Privacy, terms and support — release gate

**Status: website release approved by owner on 1 January 2027.** Historical review notes below distinguish actual verification from owner approval.

## Existing public destinations

Reviewed 31 December 2026; reachability and listing metadata rechecked 1 January 2027:

- [Google Play listing](https://play.google.com/store/apps/details?id=com.nepalifx.lendennotes) lists NepaliFx and support email `fxnepali@gmail.com`.
- [Current linked app privacy policy](https://nepalifx.com/lenden-notes/privacy-policy.html) is hosted on the developer's existing domain. Keep this working; the new site's privacy page points directly to it. The app policy and website privacy notice are distinct.
- The old Vite site's privacy page source uses the `/#privacy-policy` fragment. That browser fragment never reaches the web server. The new Astro homepage implements an exact-hash redirect to `/privacy-policy/`, with a footer anchor/link fallback without JavaScript. Other fragments are unaffected. Verify existing app/store links, the direct route and HTTP status at cutover, including redirects with JavaScript disabled.
- The exact Google Play privacy link contains a double slash; on 1 January 2027 both that URL and the normalized URL returned HTTP 200 with identical content. The live Vite homepage returned HTTP 200; its direct `/privacy-policy/` returned HTTP 404 (the new site provides that route). The published policy still describes some planned/future behaviours and lists `mail@nepalifx.com`, whereas the store lists `fxnepali@gmail.com`. The listing declares no data collected or shared (developer-provided disclosure, not independently verified). Confirm actual app behaviour and monitored channels.
- Existing policy versions differ in wording and dates; reconcile them with the shipped app instead of silently replacing the currently published policy. Confirm whether the branded support inbox is monitored before substituting it for the publicly listed email.

## Historical review and operational checks

- [x] Owner confirmed Sunil Kumar Limbu (NepaliFx), UK, `fxnepali@gmail.com` for website privacy and support.
- [ ] Confirm any additional controller contact details, actual data processing and retention.
- [ ] Review app release behaviour and actual SDKs, permissions, local storage, data collection/sharing, backup, export, deletion and security statements. Confirm consistency with store disclosures and current app policy.
- [ ] Confirm website hosting, logging, cookies, analytics, external services and any data received through correspondence. Establish purposes, applicable legal bases, recipients, international transfers, retention and privacy rights/complaint channels appropriate to the actual operation. Review against [ICO guidance on privacy information](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/).
- [ ] Review the scope of website and app terms, legal operator, any applicable consumer rights, store terms and intended use. Seek qualified legal review as appropriate.
- [ ] Approve final notices and real effective/revision dates. Replace the preview drafts with approved text and review indexing before release.
- [ ] Test all existing privacy/support entry points and custom 404 response through the production hosting setup. Keep the old policy reachable. Verify the support address independently without sending a test to a real customer.

Unapproved fixture builds show draft wording or omit unapproved text; approved builds display the dated website notice and terms. Preview builds remain non-indexable. The existing published app policy remains linked in both modes. The v1.0 candidate reuses the confirmed active Formspree endpoint for new iOS waitlist sign-ups only, with a required unchecked purpose-specific opt-in. Preview and unapproved builds do not submit. No subscriber migration, database or analytics. The old Vite waitlist records must be handled separately.

See [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) for owner confirmation, including existing Formspree waitlist retention and hosting/proxy logging. The v0.9 container disables its own access log but does not control proxy or provider logs. The mobile app policy is unchanged.

## v1.0 release decision — 1 January 2027

The owner subsequently approved all release decisions and requested production GitHub changes. The website-specific notice and terms use the approved operator/contact and effective date. New iOS signups are processed by Formspree for one notification and deleted within 30 days after notification or closure, promptly on withdrawal. Support correspondence is retained for up to 12 months after resolution subject to necessary legal exceptions. Legacy submissions are not automatically opted in.

Formspree's [security page](https://formspree.io/security/) states that its service is hosted in the US and that it relies on standard contractual clauses. DigitalOcean's [data processing agreement](https://www.digitalocean.com/legal/data-processing-agreement) contains UK transfer provisions. These are public provider statements, not verification of the account's individual contractual settings or actual proxy log retention. The website container disables access logging; actual provider/proxy log settings, email service transfer safeguards and deletion procedures remain operational checks. The owner should maintain appropriate agreements and records. The website notice reflects the known facts and retention criteria, without claiming to have audited provider accounts or altering the mobile app's policy.
