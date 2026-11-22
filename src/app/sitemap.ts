import type { MetadataRoute } from "next";
import { labs } from "@/data/labs";
import { lanes } from "@/data/lanes";
import { topics } from "@/data/topics";
import { getFeed } from "@/lib/feed";
import { guides } from "@/lib/guides";
import { absoluteUrl, site } from "@/site.config";

/** Trust pages and other hand-written pages. Add a new top-level page here. */
const STATIC_PAGES = ["/glossary", "/about", "/how-it-works", "/contact", "/privacy", "/terms", "/disclosure", "/advertise", "/sierra-agi"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Feed pages change every time the feed refreshes, so that is their last-modified time.
  const feed = await getFeed();
  const refreshed = new Date(feed.fetchedAt);
  const reviewed = new Date(`${site.lastReviewed}T00:00:00Z`);
  const newestGuide = guides.reduce((latest, g) => (g.updated > latest ? g.updated : latest), site.lastReviewed);

  const feedPages = [
    "/",
    ...lanes.map((lane) => `/${lane.id}`),
    "/labs",
    ...labs.map((lab) => `/labs/${lab.id}`),
    "/topics",
    ...topics.map((topic) => `/topics/${topic.id}`),
    "/sources",
  ];

  return [
    ...feedPages.map((path) => ({ url: absoluteUrl(path), lastModified: refreshed, changeFrequency: "hourly" as const })),
    { url: absoluteUrl("/guides"), lastModified: new Date(`${newestGuide}T00:00:00Z`) },
    ...guides.map((guide) => ({ url: absoluteUrl(`/guides/${guide.slug}`), lastModified: new Date(`${guide.updated}T00:00:00Z`) })),
    ...STATIC_PAGES.map((path) => ({ url: absoluteUrl(path), lastModified: reviewed })),
  ];
}
