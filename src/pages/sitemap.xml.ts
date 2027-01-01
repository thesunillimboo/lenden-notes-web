import type { APIRoute } from "astro";
import {
  getPublishedBlog,
  getPublishedHelp,
  contentHref,
} from "../utils/content";
import {
  canonicalUrl,
  indexableStaticPaths,
  isIndexablePath,
  isPublicRelease,
} from "../utils/seo";
import { siteConfig } from "../config/site.mjs";

const escapeXml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[char]!,
  );

export const GET: APIRoute = async () => {
  const urls: { path: string; lastmod?: string }[] = [];
  if (isPublicRelease()) {
    const [blog, help] = await Promise.all([
      getPublishedBlog(),
      getPublishedHelp(),
    ]);
    const { paths } = siteConfig;
    for (const path of indexableStaticPaths) {
      if (
        isIndexablePath(path) &&
        (path !== paths.blog || blog.length) &&
        (path !== paths.help || help.length)
      )
        urls.push({ path });
    }
    for (const { id, data } of blog)
      urls.push({
        path: contentHref("blog", id),
        lastmod: data.updatedDate ?? data.publishDate,
      });
    // A guide's last-reviewed date isn't necessarily a substantive modification.
    for (const { id } of help) urls.push({ path: contentHref("help", id) });
  }
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map(
        ({ path, lastmod }) =>
          `  <url><loc>${escapeXml(canonicalUrl(path))}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ""}</url>\n`,
      )
      .join("") +
    "</urlset>\n";
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
