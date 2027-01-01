// @ts-check

/** Public, build-time configuration. Do not put secrets or subscriber data here. */
export const siteConfig = Object.freeze({
  name: "LenDen Notes",
  description: "LenDen Notes helps you remember who owes what.",
  url: "https://lendennotes.com",
  language: "en",
  themeColor: "#0F766E",
  search: Object.freeze({
    // Owner approved public release on 2027-01-01; preview still requires preview mode.
    releaseApproved: true,
    defaultShareImage: Object.freeze({
      path: "/social/og-default.png",
      alt: "LenDen Notes — Remember who owes what. Personal lending and borrowing tracker.",
      width: 1200,
      height: 630,
    }),
    // Search discovery and model-training preferences are independent.
    // Keep the search crawler allowed at launch; training policy is owner-reviewable.
    allowOpenAITraining: false,
  }),
  paths: Object.freeze({
    home: "/",
    download: "/download/",
    features: "/features/",
    howItWorks: "/how-it-works/",
    blog: "/blog/",
    help: "/help/",
    faq: "/faq/",
    about: "/about/",
    contact: "/contact/",
    privacy: "/privacy-policy/",
    terms: "/terms/",
  }),
  support: Object.freeze({
    email: "fxnepali@gmail.com",
    appPrivacyPolicy: "https://nepalifx.com/lenden-notes/privacy-policy.html",
  }),
  operator: Object.freeze({
    name: "Sunil Kumar Limbu (NepaliFx)",
    privacyEmail: "fxnepali@gmail.com",
  }),
  socials: Object.freeze({
    facebook: "https://www.facebook.com/lendennotes",
  }),
  legal: Object.freeze({
    // Owner approved the website notice, terms and release on 2027-01-01.
    noticeApproved: true,
    effectiveDate: "2027-01-01",
  }),
  waitlist: Object.freeze({
    enabled: true,
    endpoint: "https://formspree.io/f/xdajoaaq",
    consentVersion: "ios-launch-v1",
    consent:
      "I agree to receive one email from LenDen Notes (NepaliFx) when the iPhone app launches.",
  }),
  stores: Object.freeze({
    // Previously supplied by the owner; recheck listing before launch.
    android:
      "https://play.google.com/store/apps/details?id=com.nepalifx.lendennotes",
    // Leave null until the public App Store listing is verified.
    ios: null,
  }),
});
