import { cacheLife } from "next/cache";
import snapshot from "@/data/snapshot.json";
import { sources } from "@/data/sources";
import { aggregate, type FeedData } from "@/lib/aggregate";
import { site } from "@/site.config";

export type Feed = FeedData & {
  /** True when no live source could be reached and the saved copy is shown instead. */
  fromSnapshot: boolean;
};

/** Fewer live items than this means something is wrong with the network, not with the news. */
const MIN_LIVE_ITEMS = 20;

/**
 * The aggregated feed, shared by every page that shows headlines.
 *
 * Cached with the "feed" profile from next.config.ts (refreshed in the background
 * about once an hour), so pages are prerendered and a visitor never waits on a
 * source. If the sources cannot be reached at all (including at build time with
 * no network), the committed snapshot is used instead of failing.
 */
export async function getFeed(): Promise<Feed> {
  "use cache";
  cacheLife("feed");

  try {
    const data = await aggregate(sources, { userAgent: site.feedUserAgent, timeoutMs: 8000 });
    if (data.items.length >= MIN_LIVE_ITEMS) return { ...data, fromSnapshot: false };
  } catch {
    // fall through to the snapshot
  }
  return { ...(snapshot as unknown as FeedData), fromSnapshot: true };
}
