import { guides } from "@/lib/guides";
import { buildRss } from "@/lib/xml";
import { absoluteUrl, site } from "@/site.config";

/** RSS feed of the site's own guides. */
export function GET() {
  const sorted = [...guides].sort((a, b) => b.updated.localeCompare(a.updated));
  const updated = new Date(`${sorted[0]?.updated ?? "2026-11-22"}T00:00:00Z`);
  const xml = buildRss(
    {
      title: `${site.name}: guides`,
      description: "Plain-language guides to the ideas behind AI news.",
      siteUrl: absoluteUrl("/guides"),
      selfUrl: absoluteUrl("/guides/feed.xml"),
      language: site.language,
      updated,
    },
    sorted.map((guide) => ({
      title: guide.title,
      link: absoluteUrl(`/guides/${guide.slug}`),
      date: new Date(`${guide.published}T00:00:00Z`),
      description: guide.description,
      category: guide.category,
    })),
  );
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
