# Privacy, terms and support — release gate

**Status: draft / owner review required.** No policy or terms in this document become effective automatically. Do not deploy the new site until the owner approves the final wording and compatibility tests.

## Existing public destinations

Reviewed 31 December 2026:

- [Google Play listing](https://play.google.com/store/apps/details?id=com.nepalifx.lendennotes) lists NepaliFx and support email `fxnepali@gmail.com`.
- [Current linked app privacy policy](https://nepalifx.com/lenden-notes/privacy-policy.html) is hosted on the developer's existing domain. Keep this working; the new site's privacy page points directly to it. The app policy and website privacy notice are distinct.
- The old Vite site's privacy page source uses the `/#privacy-policy` fragment. That browser fragment never reaches the web server. The new Astro homepage implements an exact-hash redirect to `/privacy-policy/`, with a footer anchor/link fallback without JavaScript. Other fragments are unaffected. Verify existing app/store links, the direct route and HTTP status at cutover, including redirects with JavaScript disabled.
- Existing policy versions differ in wording and dates; reconcile them with the shipped app instead of silently replacing the currently published policy. Confirm whether the branded support inbox is monitored before substituting it for the publicly listed email.

## Approval checklist

- [ ] Confirm legal operator/controller identity, location/contact address, and monitored support/privacy channels.
- [ ] Review app release behaviour and actual SDKs, permissions, local storage, data collection/sharing, backup, export, deletion and security statements. Confirm consistency with store disclosures and current app policy.
- [ ] Confirm website hosting, logging, cookies, analytics, external services and any data received through correspondence. Establish purposes, applicable legal bases, recipients, international transfers, retention and privacy rights/complaint channels appropriate to the actual operation. Review against [ICO guidance on privacy information](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/).
- [ ] Review the scope of website and app terms, legal operator, any applicable consumer rights, store terms and intended use. Seek qualified legal review as appropriate.
- [ ] Approve final notices and real effective/revision dates. Replace the preview drafts with approved text and review indexing before release.
- [ ] Test all existing privacy/support entry points and custom 404 response through the production hosting setup. Keep the old policy reachable. Verify the support address independently without sending a test to a real customer.

Preview builds show clearly marked draft outlines. Public-mode builds omit draft legal text; this is not an approval mechanism or permission to publish an incomplete website. The existing published app policy remains linked in both modes. No subscriber forms, database or analytics added in this milestone.
