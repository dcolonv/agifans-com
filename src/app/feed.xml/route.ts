import { sources } from "@/data/sources";
import { getFeed } from "@/lib/feed";
import { frontPage } from "@/lib/select";
import { buildRss, itemsToRss } from "@/lib/xml";
import { absoluteUrl, site } from "@/site.config";

const sourceFeeds = Object.fromEntries(sources.map((s) => [s.id, s.kind === "rss" ? s.feed : s.site]));

/** The front page as RSS: headline, link to the original, and who published it. */
export async function GET() {
  const feed = await getFeed();
  const updated = new Date(feed.fetchedAt);
  const items = frontPage(feed.items, updated).slice(0, 100);
  const xml = buildRss(
    {
      title: `${site.name}: AI and LLM news`,
      description: site.description,
      siteUrl: absoluteUrl("/"),
      selfUrl: absoluteUrl("/feed.xml"),
      language: site.language,
      updated,
    },
    itemsToRss(items, sourceFeeds),
  );
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
