import type { APIRoute } from "astro";
import { isPublicRelease } from "../utils/seo";
import { siteConfig } from "../config/site.mjs";

export const GET: APIRoute = () => {
  // Preview is not a security boundary: keep staging private as well.
  const rules = isPublicRelease()
    ? [
        "User-agent: *",
        "Allow: /",
        "",
        "User-agent: OAI-SearchBot",
        "Allow: /",
        "",
        "User-agent: GPTBot",
        siteConfig.search.allowOpenAITraining ? "Allow: /" : "Disallow: /",
        "",
        `Sitemap: ${new URL("/sitemap.xml", siteConfig.url).href}`,
        "",
      ].join("\n")
    : "User-agent: *\nDisallow: /\n";
  return new Response(rules, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
