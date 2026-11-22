import { laneById, lanes } from "../data/lanes.ts";
import type { Source } from "../data/sources.ts";
import type { FeedItem } from "./aggregate.ts";
import { escapeXml } from "./text.ts";

/**
 * XML outputs: the combined RSS feed, the guides RSS feed and the OPML source list.
 * Pure functions; the route handlers only add headers.
 */

type Channel = { title: string; description: string; siteUrl: string; selfUrl: string; language: string; updated: Date };

export type RssEntry = {
  title: string;
  link: string;
  date: Date;
  description?: string;
  category?: string;
  /** Name and feed URL of the original publisher, for aggregated items. */
  source?: { name: string; url: string };
};

export function buildRss(channel: Channel, entries: RssEntry[]): string {
  const items = entries
    .map((entry) =>
      [
        "    <item>",
        `      <title>${escapeXml(entry.title)}</title>`,
        `      <link>${escapeXml(entry.link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(entry.link)}</guid>`,
        `      <pubDate>${entry.date.toUTCString()}</pubDate>`,
        entry.description ? `      <description>${escapeXml(entry.description)}</description>` : "",
        entry.category ? `      <category>${escapeXml(entry.category)}</category>` : "",
        entry.source ? `      <source url="${escapeXml(entry.source.url)}">${escapeXml(entry.source.name)}</source>` : "",
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(channel.title)}</title>
    <link>${escapeXml(channel.siteUrl)}</link>
    <description>${escapeXml(channel.description)}</description>
    <language>${escapeXml(channel.language)}</language>
    <lastBuildDate>${channel.updated.toUTCString()}</lastBuildDate>
    <ttl>60</ttl>
    <atom:link href="${escapeXml(channel.selfUrl)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

/** Feed items as RSS entries: headline, link to the original, and who published it. Never article text. */
export function itemsToRss(items: FeedItem[], sourceFeeds: Record<string, string>): RssEntry[] {
  return items.map((item) => ({
    title: item.title,
    link: item.url,
    date: new Date(item.published),
    description: `${item.sourceName} · ${laneById[item.lane].name}`,
    category: laneById[item.lane].name,
    source: { name: item.sourceName, url: sourceFeeds[item.source] ?? item.url },
  }));
}

/** OPML 2.0 with one folder per lane. Only real RSS/Atom feeds are listed. */
export function buildOpml(title: string, sources: Source[], created: Date): string {
  const folders = lanes
    .map((lane) => {
      const inLane = sources.filter((s) => s.lane === lane.id && s.kind === "rss");
      if (inLane.length === 0) return "";
      const outlines = inLane
        .map(
          (s) =>
            `      <outline type="rss" text="${escapeXml(s.name)}" title="${escapeXml(s.name)}" xmlUrl="${escapeXml(s.feed)}" htmlUrl="${escapeXml(s.site)}" description="${escapeXml(s.description)}" />`,
        )
        .join("\n");
      return `    <outline text="${escapeXml(lane.name)}" title="${escapeXml(lane.name)}">\n${outlines}\n    </outline>`;
    })
    .filter(Boolean)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>${escapeXml(title)}</title>
    <dateCreated>${created.toUTCString()}</dateCreated>
  </head>
  <body>
${folders}
  </body>
</opml>
`;
}
