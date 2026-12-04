import { gunzipSync, gzipSync } from "node:zlib";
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
 * One aggregation, shared by every page and every server instance.
 *
 * Reading all the sources costs about two seconds of CPU, and plain `'use cache'`
 * lives in the memory of one server instance, so each page that refreshed used to
 * read every source again. The remote cache holds the result once for all of them:
 * the first page to refresh in an hour pays for the aggregation and the rest reuse it.
 *
 * Stored as gzipped JSON in base64, about a third of the plain size, because the
 * remote cache is metered by the kilobyte on every read.
 */
async function sharedFeed(): Promise<string> {
  "use cache: remote";
  cacheLife("feed");

  return gzipSync(JSON.stringify(await loadFeed())).toString("base64");
}

/** The live feed, or the committed snapshot if the sources cannot be reached at all. */
async function loadFeed(): Promise<Feed> {
  try {
    const data = await aggregate(sources, { userAgent: site.feedUserAgent, timeoutMs: 8000 });
    if (data.items.length >= MIN_LIVE_ITEMS) return { ...data, fromSnapshot: false };
  } catch {
    // fall through to the snapshot
  }
  return { ...(snapshot as unknown as FeedData), fromSnapshot: true };
}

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

  return JSON.parse(gunzipSync(Buffer.from(await sharedFeed(), "base64")).toString("utf8")) as Feed;
}
