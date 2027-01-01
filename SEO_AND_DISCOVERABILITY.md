# LenDen Notes — Search and AI discoverability

**Milestone:** v0.7 · **Updated:** 1 January 2027 · **Status:** implemented, not publicly launched

## Objective

Make LenDen Notes useful and easy to understand for people who need a personal lending and borrowing tracker, and make its public information accessible to search engines and search-based AI systems. A site visit is useful only if it leads to understanding the app, a successful help journey or a meaningful download action. No ranking, AI citation or installation is guaranteed.

## 1. Search intent and content

| Audience need                                           | Primary destination                          |
| ------------------------------------------------------- | -------------------------------------------- |
| Personal lending and borrowing tracker; who owes what   | Homepage                                     |
| App capabilities and actual interface                   | Features; How it works                       |
| Android app download; iPhone availability               | Download                                     |
| Keeping lending records and tracking partial repayments | Educational blog articles                    |
| Adding records, repayments and checking due dates       | Help Centre                                  |
| Product identity, questions, help and privacy           | About, FAQ, Contact and existing policy link |

Answer one clear reader question per article, use concrete examples and original screenshots, and link to the most relevant product or help page. Keep the positioning clear: record-keeping, not a lender, payment service or bank. Do not create thin keyword variants, fake ratings, manufactured backlinks, unverified testimonials or financial claims.

The seven initial manuscripts were approved editorially by the owner on 1 January 2027 and are included in normal builds. Live-device walkthroughs, current release version/availability, screenshot recency and policy accuracy remain launch gates.

## 2. Technical implementation

- Use page-specific titles/descriptions and the configured production origin, trailing-slash self-canonicals and one H1/main landmark.
- Shared SEO rendering provides Open Graph and X/Twitter summary-large-image metadata with a local branded 1200 × 630 PNG (`public/social/og-default.png`). Article-specific share images can override it. Use representative approved image assets; the generic brand card is not an article illustration in article schema.
- Build `/sitemap.xml` and `/robots.txt` as static Astro endpoints. Sitemap entries come only from the indexable static allowlist and the same published blog/help helpers that generate detail routes. Empty collections, drafts, future content, 404 and unapproved legal pages are excluded. Blog lastmod uses actual published/updated dates; don't manufacture dates for static pages or equate a help review with a modification.
- JSON-LD describes WebSite, editorial publisher, SoftwareApplication, WebPage/CollectionPage, BlogPosting and detail BreadcrumbList as applicable. It is non-executable JSON, safely escaped, and emitted only on eligible public pages. Help page review dates describe the editorial review. There is no fabricated app price, rating or review and no claim of software-app rich-result eligibility. Breadcrumb links are visible.
- Keep FAQ answers readable in regular HTML; don't add FAQ rich-result markup merely to pursue a special appearance. No paid SEO plugin, AI-specific keyword stuffing, llms.txt requirement, hidden content or additional runtime dependencies.

## 3. Two release safeguards

Actual indexing requires **both** the committed `siteConfig.search.releaseApproved: true` (owner approves release PR after all gates) and `PUBLIC_SITE_MODE=public` (approved Coolify production build). Until then, all pages return `noindex, nofollow` metadata, omit canonical/social/schema data, block automatic crawling via robots.txt and emit an empty sitemap without advertising it. Never set either switch just to preview the site.

Preview noindex and robots are not access control. A crawler blocked in robots.txt may not see the noindex tag and could still list a linked URL; staging should therefore be private or access-controlled, not publicly linked. Do not replace the live Vite site with the gated preview or submit its empty sitemap.

The isolated test suite simulates all four switch combinations and checks that every indexable HTML page has exactly one matching sitemap URL and that no non-indexable page is included. It never changes the real configuration.

## 4. Search-based AI and crawling policy

At approved launch, normal search crawlers and OAI-SearchBot may crawl public content. Search visibility and training are separate: the provisional conservative setting blocks GPTBot (OpenAI training) while allowing OAI-SearchBot (search). Owner can review/change `allowOpenAITraining` before launch; this does not globally control all providers' training. Search systems determine citation/visibility independently. Keep helpful content accessible as static HTML and prioritise accurate answers, author/source transparency, contextual links, and timely corrections.

Google's generative search guidance emphasises ordinary SEO and genuinely useful content rather than special AI-only markup. Official reference material:

- [Google — optimising for generative AI search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google — sitemap best practices](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google — noindex and crawler accessibility](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Google — structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Google — article markup](https://developers.google.com/search/docs/appearance/structured-data/article)
- [Google — breadcrumb markup](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
- [Google — software application markup](https://developers.google.com/search/docs/appearance/structured-data/software-app)
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)

## 5. Release and measurement checklist

- [ ] Validate current app releases, support email, both store links (iOS only if verified), policy/terms and privacy compatibility. Verify share card and content as owner.
- [ ] Complete dependency review, responsive/accessibility/performance QA, test protected static staging on Coolify, domain/HTTPS and rollback. Confirm real 404 status.
- [ ] Approve release PR, set both indexing controls for production only; check production HTML, robots.txt, sitemap.xml, canonical host, share-image HTTP response and redirects after cutover.
- [ ] Verify ownership of the domain property in Google Search Console and submit https://lendennotes.com/sitemap.xml only after the approved public build. Inspect representative product, blog and help URLs and monitor crawl/index status. Run Google's Rich Results Test and Schema Markup Validator for applicable pages; eligibility does not guarantee rich results.
- [ ] Consider Bing Webmaster Tools for additional search discovery. Do not submit unapproved deployments or duplicate URL variations.
- [ ] Start with Search Console (queries, impressions, clicks) and Play Console acquisition/install data. These are separate metrics; do not treat clicks as installs or claim exact attribution without measurement.
- [ ] Review user-facing website notice, data flows, consent requirements and analytics choices before adding GA, another provider or events. Proposed metrics: download-page view, store-specific outbound click, help journeys; never send ledger content, email addresses or personally identifying parameters. No analytics or consent implementation has been added in v0.7.

Review actual queries and feedback, improve existing answers before producing additional articles, and maintain stable URLs. Measure meaningful outcomes over weeks/months, not immediate rank changes.
