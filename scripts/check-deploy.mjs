// Docker deployment guard. Ordinary Astro builds can still exercise both
// release-gate branches in isolated tests without creating an approved image.
import { siteConfig } from "../src/config/site.mjs";

const mode = process.env.PUBLIC_SITE_MODE ?? "preview";
if (!["preview", "public"].includes(mode)) {
  throw new Error("PUBLIC_SITE_MODE must be preview or public.");
}
if (mode === "public" && !siteConfig.search.releaseApproved) {
  throw new Error(
    "Public deployment not approved. Complete release checklist before enabling the production flag.",
  );
}
if (
  mode === "public" &&
  (!siteConfig.legal.noticeApproved || !siteConfig.legal.effectiveDate)
) {
  throw new Error(
    "Website privacy notice and terms must be reviewed and dated before public deployment.",
  );
}
console.log(`Deployment build mode: ${mode}.`);
