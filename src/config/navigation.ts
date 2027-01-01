import { siteConfig } from "./site.mjs";

/** Pass only existing destinations to shared navigation. */
export interface NavLink {
  label: string;
  href: string;
}

const { paths } = siteConfig;

/** Add a path only when its corresponding route is implemented. */
export const availableRoutes: readonly string[] = [
  paths.home,
  paths.features,
  paths.howItWorks,
  paths.download,
  paths.about,
  paths.contact,
  paths.faq,
  paths.blog,
  paths.help,
  paths.privacy,
  paths.terms,
];

const primary: readonly NavLink[] = [
  { label: "Features", href: paths.features },
  { label: "How it works", href: paths.howItWorks },
  { label: "Blog", href: paths.blog },
  { label: "Help", href: paths.help },
  { label: "FAQ", href: paths.faq },
];

const footer: readonly NavLink[] = [
  ...primary,
  { label: "Download", href: paths.download },
  { label: "About", href: paths.about },
  { label: "Contact", href: paths.contact },
  { label: "Privacy policy", href: paths.privacy },
  { label: "Terms", href: paths.terms },
];

export function getNavigation() {
  const isAvailable = ({ href }: NavLink) => availableRoutes.includes(href);
  return {
    links: primary.filter(isAvailable),
    footerLinks: footer.filter(isAvailable),
    downloadHref: paths.download,
  };
}
