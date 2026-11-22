import type { ReactNode } from "react";
import { laneById } from "@/data/lanes";
import type { FeedItem } from "@/lib/aggregate";
import type { Feed } from "@/lib/feed";
import { dayLabel, groupByDay } from "@/lib/select";
import { FeedView, type ViewGroup } from "./FeedView";

/** Shape feed items for the client list: day groups, lane names, and excerpts only where the lane shows them. */
export function toViewGroups(items: FeedItem[], now: Date, options: { excerpts: boolean }): ViewGroup[] {
  return groupByDay(items).map((group) => ({
    day: group.day,
    label: dayLabel(group.day, now),
    items: group.items.map((item) => ({
      id: item.id,
      title: item.title,
      url: item.url,
      source: item.sourceName,
      lane: laneById[item.lane].name,
      published: item.published,
      ...(options.excerpts && laneById[item.lane].showExcerpts && item.excerpt ? { excerpt: item.excerpt } : {}),
      ...(item.hn ? { hn: item.hn } : {}),
    })),
  }));
}

type Props = {
  feed: Feed;
  items: FeedItem[];
  excerpts?: boolean;
  showLane?: boolean;
  tools?: boolean;
  midSlot?: ReactNode;
  emptyText?: string;
  headingLevel?: 2 | 3;
};

/** A list of headlines grouped by day. */
export function FeedList({ feed, items, excerpts = false, showLane = true, tools = true, midSlot, emptyText, headingLevel }: Props) {
  const now = new Date(feed.fetchedAt);
  return (
    <FeedView
      groups={toViewGroups(items, now, { excerpts })}
      renderedAt={feed.fetchedAt}
      showLane={showLane}
      tools={tools}
      midSlot={midSlot}
      emptyText={emptyText}
      headingLevel={headingLevel}
    />
  );
}

/** "Refreshed at … from N of M sources", or the notice shown when the saved copy is in use. */
export function RefreshLine({ feed }: { feed: Feed }) {
  const ok = feed.status.filter((s) => s.ok).length;
  const at = new Date(feed.fetchedAt);
  const time = `${String(at.getUTCHours()).padStart(2, "0")}:${String(at.getUTCMinutes()).padStart(2, "0")} UTC`;
  const date = dayLabel(feed.fetchedAt.slice(0, 10), at);
  if (feed.fromSnapshot) {
    return (
      <p className="rounded-md border border-accent bg-accent-soft px-3 py-2 text-sm text-ink" role="status">
        The live sources could not be reached, so this is a saved copy from {date}, {time}. It will refresh by itself.
      </p>
    );
  }
  return (
    <p className="label text-muted">
      Refreshed{" "}
      <time dateTime={feed.fetchedAt}>
        {date}, {time}
      </time>{" "}
      · {ok} of {feed.status.length} sources answered · refreshes hourly · days are UTC
    </p>
  );
}
