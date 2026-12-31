import { siteConfig } from "./site.mjs";

/** Pass only existing destinations to shared navigation. */
export interface NavLink {
  label: string;
  href: string;
}

const { paths } = siteConfig;

/** Add a path only when its corresponding route is implemented. */
export const availableRoutes: readonly string[] = [paths.home];

const primary: readonly NavLink[] = [
  { label: "Features", href: paths.features },
  { label: "Blog", href: paths.blog },
  { label: "Help", href: paths.help },
];

const footer: readonly NavLink[] = [
  ...primary,
  { label: "Download", href: paths.download },
  { label: "About", href: paths.about },
  { label: "Contact", href: paths.contact },
  { label: "Privacy policy", href: paths.privacy },
  { label: "Terms", href: paths.terms },
];

export function getNavigation(routes = availableRoutes) {
  const isAvailable = ({ href }: NavLink) => routes.includes(href);
  // Temporary fallback points to a real section in the non-indexable homepage.
  // Once the download page exists, every generic download CTA uses that route.
  const downloadHref = routes.includes(paths.download)
    ? paths.download
    : "/#download";
  return {
    links: primary.filter(isAvailable),
    footerLinks: [
      ...footer.filter(isAvailable),
      ...(!routes.includes(paths.download)
        ? [{ label: "Download", href: downloadHref }]
        : []),
    ],
    downloadHref,
  };
}
