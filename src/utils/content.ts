import { getCollection, type CollectionEntry } from "astro:content";
import { siteConfig } from "../config/site.mjs";
import type { NavLink } from "../config/navigation";

type ContentKind = "blog" | "help";
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const today = () => new Date().toISOString().slice(0, 10);

export function contentHref(kind: ContentKind, id: string): string {
  if (!validSlug.test(id)) throw new Error(`Invalid ${kind} slug: ${id}`);
  return `${siteConfig.paths[kind]}${id}/`;
}

export async function getPublishedBlog() {
  const date = today();
  const entries = await getCollection(
    "blog",
    ({ data }) =>
      !data.draft &&
      data.publishDate <= date &&
      (!data.updatedDate || data.updatedDate <= date),
  );
  // Validate IDs before deriving routes or links.
  for (const entry of entries) contentHref("blog", entry.id);
  return entries.sort(
    (a, b) =>
      b.data.publishDate.localeCompare(a.data.publishDate) ||
      a.id.localeCompare(b.id),
  );
}

export async function getPublishedHelp() {
  const date = today();
  const entries = await getCollection(
    "help",
    ({ data }) => !data.draft && data.lastReviewed <= date,
  );
  for (const entry of entries) contentHref("help", entry.id);
  return entries.sort(
    (a, b) =>
      a.data.title.localeCompare(b.data.title) || a.id.localeCompare(b.id),
  );
}

/** Resolve only against the already-filtered collection, never raw drafts. */
export function relatedLinks<K extends ContentKind>(
  kind: K,
  entry: CollectionEntry<K>,
  published: readonly CollectionEntry<K>[],
): NavLink[] {
  const byId = new Map(published.map((item) => [item.id, item]));
  return [...new Set(entry.data.related)].flatMap((id) => {
    const related = byId.get(id);
    return related && id !== entry.id
      ? [{ label: related.data.title, href: contentHref(kind, id) }]
      : [];
  });
}
