import { statSync } from "node:fs";
import { join } from "node:path";
import { siteConfig } from "../config/site.mjs";

export interface PageMeta {
  title?: string;
  description?: string;
  noindex?: boolean;
  type?: "website" | "article";
  socialImage?: { path: string; alt: string };
  publishedTime?: string;
  modifiedTime?: string;
}

/** Always use the configured production origin, never a preview hostname. */
export function canonicalUrl(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") + "/";
  const url = new URL(siteConfig.url);
  url.pathname = path;
  return url.href;
}

export function pageTitle(title: string = siteConfig.name): string {
  return title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
}

/** Social cards must use an approved, local raster asset, not an SVG or remote URL. */
export function socialImageUrl(path: string): string {
  if (!/^\/(?!\/)[a-zA-Z0-9/_-]+\.(png|jpe?g|webp)$/i.test(path)) {
    throw new Error("Social image must be a local PNG, JPEG or WebP path.");
  }
  const file = join(process.cwd(), "public", path.slice(1));
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`Social image file is missing from public/: ${path}`);
  }
  return new URL(path, siteConfig.url).href;
}
