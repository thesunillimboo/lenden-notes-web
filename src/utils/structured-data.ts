import { siteConfig } from "../config/site.mjs";
import { canonicalUrl, type PageMeta } from "./seo";

type Node = Record<string, unknown>;
const { paths, name, url, language, stores } = siteConfig;
const websiteId = `${url}/#website`;
const appId = `${url}/#app`;
const publisherId = `${url}/#publisher`;

function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: canonicalUrl(paths.home),
    name,
    inLanguage: language,
    publisher: { "@id": publisherId },
  };
}

function publisher() {
  return {
    "@type": "Organization",
    "@id": publisherId,
    name,
    url: canonicalUrl(paths.about),
    sameAs: [siteConfig.socials.facebook],
  };
}

function application() {
  // The store link and Android operating system are supported by the visible site.
  // No inferred rating, review, price, iOS availability or financial-service claims.
  return {
    "@type": "SoftwareApplication",
    "@id": appId,
    name,
    url: canonicalUrl(paths.download),
    description:
      "A personal record-keeping app for lending, borrowing, repayments and due dates.",
    applicationCategory: "FinanceApplication",
    operatingSystem: [stores.android && "Android", stores.ios && "iOS"]
      .filter(Boolean)
      .join(", "),
    downloadUrl: [stores.android, stores.ios].filter(Boolean),
  };
}

export function structuredData(
  pathname: string,
  meta: PageMeta,
  explicitImage?: string,
) {
  const canonical = canonicalUrl(pathname);
  const path = new URL(canonical).pathname;
  const title = meta.title ?? name;
  const description = meta.description ?? siteConfig.description;
  const page: Node = {
    "@type":
      path === paths.blog || path === paths.help ? "CollectionPage" : "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: language,
    isPartOf: { "@id": websiteId },
  };
  const nodes: Node[] = [page];
  if (path === paths.home) {
    nodes.push(website(), publisher());
    page.about = { "@id": appId };
    nodes.push(application());
  } else if (path === paths.download) {
    page.mainEntity = { "@id": appId };
    nodes.push(application());
  } else if (
    path.startsWith(paths.blog) &&
    path !== paths.blog &&
    meta.type === "article" &&
    meta.publishedTime &&
    meta.articleAuthor
  ) {
    const author =
      meta.articleAuthor === name
        ? { "@type": "Organization", name, url: canonicalUrl(paths.about) }
        : { "@type": "Person", name: meta.articleAuthor };
    const articleId = `${canonical}#article`;
    page.mainEntity = { "@id": articleId };
    nodes.push(
      {
        "@type": "BlogPosting",
        "@id": articleId,
        url: canonical,
        mainEntityOfPage: { "@id": page["@id"] },
        headline: title,
        description,
        inLanguage: language,
        datePublished: meta.publishedTime,
        ...(meta.modifiedTime ? { dateModified: meta.modifiedTime } : {}),
        author,
        publisher: { "@id": publisherId },
        ...(explicitImage ? { image: explicitImage } : {}),
      },
      publisher(),
    );
  } else if (
    path.startsWith(paths.help) &&
    path !== paths.help &&
    meta.reviewedTime
  ) {
    page.lastReviewed = meta.reviewedTime;
    page.about = { "@id": appId };
  }
  const parent =
    path.startsWith(paths.blog) && path !== paths.blog
      ? { name: "Blog", href: paths.blog }
      : path.startsWith(paths.help) && path !== paths.help
        ? { name: "Help Centre", href: paths.help }
        : undefined;
  if (parent) {
    const breadcrumbId = `${canonical}#breadcrumb`;
    page.breadcrumb = { "@id": breadcrumbId };
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: canonicalUrl(paths.home),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: parent.name,
          item: canonicalUrl(parent.href),
        },
        { "@type": "ListItem", position: 3, name: title, item: canonical },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Prevent content strings from escaping the non-executable JSON-LD script element. */
export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
