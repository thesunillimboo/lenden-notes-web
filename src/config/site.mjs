// @ts-check

/** Public, build-time configuration. Do not put secrets or subscriber data here. */
export const siteConfig = Object.freeze({
  name: "LenDen Notes",
  description: "LenDen Notes helps you remember who owes what.",
  url: "https://lendennotes.com",
  language: "en",
  themeColor: "#0F766E",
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
  stores: Object.freeze({
    // Previously supplied by the owner; recheck listing before launch.
    android:
      "https://play.google.com/store/apps/details?id=com.nepalifx.lendennotes",
    // Leave null until the public App Store listing is verified.
    ios: null,
  }),
});
