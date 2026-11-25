import type { MetadataRoute } from "next";
import { robotsRules } from "@/data/crawlers";
import { absoluteUrl, site } from "@/site.config";

/**
 * Everything is open to every crawler. The AI crawlers are named in their own
 * groups (the list and its sources are in src/data/crawlers.ts) so the position
 * is stated instead of implied; `allowAiTraining` in src/site.config.ts is the
 * one switch, and it only affects the crawlers that collect training data.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: robotsRules({ allowAiTraining: site.allowAiTraining, closedPaths: ["/not-found-page"] }),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
