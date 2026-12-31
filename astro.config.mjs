// @ts-check
import { defineConfig } from "astro/config";
import { siteConfig } from "./src/config/site.mjs";

export default defineConfig({
  site: siteConfig.url,
  output: "static",
});
