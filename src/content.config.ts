import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
function generateId({ entry }: { entry: string }) {
  // A filename is the stable ID: never silently normalise or allow a frontmatter override.
  return slug.parse(entry.replace(/\.md$/, ""));
}
const common = {
  title: text,
  description: text,
  category: text,
  // Fail closed: omitting draft is never interpreted as approval to publish.
  draft: z.boolean().default(true),
  related: z.array(slug).default([]),
  socialImage: z
    .object({
      path: z.string().regex(/^\/(?!\/)[a-zA-Z0-9/_-]+\.(png|jpe?g|webp)$/i),
      alt: text,
    })
    .optional(),
};

const blog = defineCollection({
  loader: glob({
    base: "./src/content/blog",
    pattern: "*.md",
    generateId,
    deferRender: true,
  }),
  schema: ({ image }) =>
    z
      .strictObject({
        ...common,
        author: text,
        publishDate: z.iso.date(),
        updatedDate: z.iso.date().optional(),
        image: z.object({ src: image(), alt: text }).optional(),
      })
      .refine(
        (data) => !data.updatedDate || data.updatedDate >= data.publishDate,
        {
          path: ["updatedDate"],
          message: "Updated date cannot precede publication.",
        },
      ),
});

const help = defineCollection({
  loader: glob({
    base: "./src/content/help",
    pattern: "*.md",
    generateId,
    deferRender: true,
  }),
  schema: z.strictObject({
    ...common,
    lastReviewed: z.iso.date(),
    platforms: z.array(z.enum(["android", "ios"])).default([]),
    appVersion: text.optional(),
  }),
});

export const collections = { blog, help };
