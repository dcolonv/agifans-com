import type { MetadataRoute } from "next";
import { getFeed } from "@/lib/feed";
import { sitePages } from "@/lib/pages";
import { absoluteUrl } from "@/site.config";

/** Built from the one list of pages in src/lib/pages.ts, which /llms.txt also uses. Add a new page there. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Feed pages change every time the feed refreshes, so that is their last-modified time.
  const feed = await getFeed();
  const refreshed = new Date(feed.fetchedAt);

  return sitePages().map((page) =>
    page.modified === "feed"
      ? { url: absoluteUrl(page.path), lastModified: refreshed, changeFrequency: "hourly" as const }
      : { url: absoluteUrl(page.path), lastModified: new Date(`${page.modified}T00:00:00Z`) },
  );
}
