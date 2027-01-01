import type { LaneId } from "../data/lanes.ts";
import { lanePriority } from "../data/lanes.ts";
import type { Source } from "../data/sources.ts";
import { isAiRelated } from "../data/terms.ts";
import type { RawEntry } from "./parse.ts";
import { parseFeed } from "./parse.ts";
import { tagLabs, tagTopics } from "./tagging.ts";
import { cleanTitle, hashString, makeExcerpt, normalizeTitle, parseDate } from "./text.ts";
import { canonicalUrl, hostAllowed, resolveUrl } from "./url.ts";

/**
 * The feed pipeline: fetch every source, normalise entries into items, filter,
 * tag, de-duplicate and merge Hacker News. Everything except the two fetch
 * functions is pure and unit-tested. No framework imports, so the same code
 * runs in Next.js and in the command-line scripts.
 */

export type FeedItem = {
  id: string;
  title: string;
  url: string;
  source: string;
  sourceName: string;
  lane: LaneId;
  /** ISO 8601, UTC. */
  published: string;
  excerpt?: string;
  topics: string[];
  labs: string[];
  /** Present when the story is (also) on Hacker News above the points threshold. */
  hn?: { points: number; url: string };
};

export type SourceStatus = {
  id: string;
  ok: boolean;
  /** Items kept from this source in the last refresh. */
  count: number;
  /** Published time of its newest kept item. */
  latest?: string;
  error?: string;
};

/** A model in a lab's one-year list, shown on the lab's page only. */
export type LabModel = {
  lab: string;
  name: string;
  url: string;
  /** Day its Hugging Face page was created (YYYY-MM-DD), which is not always launch day. */
  created: string;
};

export type FeedData = {
  /** When the aggregation ran, ISO 8601. */
  fetchedAt: string;
  items: FeedItem[];
  /** The newest models of each lab read from Hugging Face. Kept out of `items`, which holds 30 days only. */
  models: LabModel[];
  status: SourceStatus[];
};

export type HnHit = {
  objectID: string;
  title?: string | null;
  url?: string | null;
  points?: number | null;
  created_at?: string;
};

/** A model as Hugging Face's public API lists it. */
export type HfModel = {
  id: string;
  likes?: number;
  /** When the repository was created, usually within a week of the launch but sometimes a month off. The API gives no launch time. */
  createdAt?: string;
};

export const MAX_AGE_DAYS = 30;
export const ENTRIES_PER_SOURCE = 25;
/** Labs also upload converters, test runs and side projects. A model is listed once this many people have liked it. */
export const HF_MIN_LIKES = 100;
/** How far back a lab's own list of models goes, and how many it holds. */
export const MODEL_LIST_DAYS = 365;
export const MODELS_PER_LAB = 12;
const DAY_MS = 86_400_000;
const FUTURE_TOLERANCE_MS = 3_600_000;
const MAX_BODY_BYTES = 1_500_000;

// ───────────────────────────────────────────────────────────── pure functions

/** Turn a source's raw entries into feed items: clean, check the link host, filter, tag. Newest first. */
export function normalizeEntries(source: Source, entries: RawEntry[], now: Date, maxAgeDays = MAX_AGE_DAYS): FeedItem[] {
  const items: FeedItem[] = [];
  const seen = new Set<string>();
  const oldest = now.getTime() - maxAgeDays * DAY_MS;
  const newest = now.getTime() + FUTURE_TOLERANCE_MS;
  const exclude = source.exclude ? new RegExp(source.exclude, "i") : undefined;

  for (const entry of entries) {
    let title = cleanTitle(entry.title);
    const url = resolveUrl(entry.link, source.site);
    const date = parseDate(entry.date);
    if (!title || !url || !date) continue;
    const time = date.getTime();
    if (time < oldest || time > newest) continue;
    if (!hostAllowed(url, source.hosts)) continue;

    if (exclude?.test(title)) continue;
    if (source.titlePrefix) title = withPrefix(title, source.titlePrefix);
    const excerpt = makeExcerpt(entry.summary, title);
    const haystack = excerpt ? `${title} — ${excerpt}` : title;
    if (source.filter === "ai" && !isAiRelated(haystack)) continue;

    const key = canonicalUrl(url);
    if (seen.has(key)) continue;
    seen.add(key);

    const labs = tagLabs(haystack);
    if (source.lab && !labs.includes(source.lab)) labs.unshift(source.lab);
    const topics = [...new Set([...tagTopics(haystack), ...(source.topics ?? [])])];
    if (source.lane === "releases" && !topics.includes("open-source")) topics.push("open-source");

    items.push({
      id: hashString(key),
      title,
      url,
      source: source.id,
      sourceName: source.name,
      lane: source.lane,
      published: date.toISOString(),
      ...(excerpt ? { excerpt } : {}),
      topics,
      labs,
    });
  }
  return sortItems(items).slice(0, ENTRIES_PER_SOURCE);
}

/**
 * Put a project name in front of a bare release title ("v0.12.3" → "Ollama v0.12.3")
 * without repeating words the title already starts with
 * ("Agents SDK v1.0" + "OpenAI Agents SDK" → "OpenAI Agents SDK v1.0").
 */
export function withPrefix(title: string, prefix: string): string {
  const lower = title.toLowerCase();
  if (lower.includes(prefix.toLowerCase())) return title;
  const words = prefix.split(/\s+/);
  for (let skip = 1; skip < words.length; skip++) {
    const tail = words.slice(skip).join(" ").toLowerCase();
    if (lower.startsWith(tail)) return `${words.slice(0, skip).join(" ")} ${title}`;
  }
  return `${prefix} ${title}`;
}

/** Hugging Face models as feed entries, titled with the model's own name; normalizeEntries() does the rest. */
export function hfEntries(models: HfModel[]): RawEntry[] {
  return models
    .filter((model) => (model.likes ?? 0) >= HF_MIN_LIKES)
    .map((model) => ({ title: model.id.split("/").pop(), link: `https://huggingface.co/${model.id}`, date: model.createdAt }));
}

/** The lab's newest models from the past year, newest first, under their own names. Same likes and name rules as the feed. */
export function labModels(source: Source, models: HfModel[], now: Date): LabModel[] {
  if (!source.lab) return [];
  const lab = source.lab;
  return normalizeEntries({ ...source, titlePrefix: undefined }, hfEntries(models), now, MODEL_LIST_DAYS)
    .slice(0, MODELS_PER_LAB)
    .map((item) => ({ lab, name: item.title, url: item.url, created: item.published.slice(0, 10) }));
}

/** Hacker News hits as Community items: AI filter on the title, link to the story itself. */
export function normalizeHnHits(source: Source, hits: HnHit[], now: Date): FeedItem[] {
  const items: FeedItem[] = [];
  const oldest = now.getTime() - MAX_AGE_DAYS * DAY_MS;
  const exclude = source.exclude ? new RegExp(source.exclude, "i") : undefined;
  for (const hit of hits) {
    const title = cleanTitle(hit.title);
    const date = parseDate(hit.created_at);
    if (!title || !date || !hit.objectID) continue;
    if (exclude?.test(title)) continue;
    if (date.getTime() < oldest || date.getTime() > now.getTime() + FUTURE_TOLERANCE_MS) continue;
    if (!isAiRelated(title)) continue;
    const discussion = `https://news.ycombinator.com/item?id=${encodeURIComponent(hit.objectID)}`;
    const url = resolveUrl(hit.url) ?? discussion;
    items.push({
      id: hashString(canonicalUrl(url)),
      title,
      url,
      source: source.id,
      sourceName: source.name,
      lane: source.lane,
      published: date.toISOString(),
      topics: tagTopics(title),
      labs: tagLabs(title),
      hn: { points: Math.max(0, Math.round(hit.points ?? 0)), url: discussion },
    });
  }
  return sortItems(items);
}

/** Newest first; on equal time the higher-priority lane first. */
export function sortItems(items: FeedItem[]): FeedItem[] {
  return [...items].sort(
    (a, b) => b.published.localeCompare(a.published) || lanePriority[a.lane] - lanePriority[b.lane] || a.id.localeCompare(b.id),
  );
}

function preferred(a: FeedItem, b: FeedItem): FeedItem {
  const byLane = lanePriority[a.lane] - lanePriority[b.lane];
  if (byLane !== 0) return byLane < 0 ? a : b;
  return a.published <= b.published ? a : b;
}

/**
 * Merge items from all sources into one list without duplicates.
 * Two items are the same story when their canonical URLs match or their
 * normalised titles are identical. The higher-priority lane wins, then the
 * earlier item. A Hacker News item that duplicates another item is folded into
 * it as "N points on HN" instead of being listed twice.
 */
export function mergeItems(items: FeedItem[]): FeedItem[] {
  const byUrl = new Map<string, FeedItem>();
  const byTitle = new Map<string, FeedItem>();
  const kept = new Set<FeedItem>();

  // Process non-HN items first so an HN duplicate always folds into the original.
  const ordered = [...items].sort((a, b) => Number(a.lane === "community") - Number(b.lane === "community"));

  for (const item of ordered) {
    const urlKey = canonicalUrl(item.url);
    const titleKey = normalizeTitle(item.title);
    const existing = byUrl.get(urlKey) ?? (titleKey.length >= 12 ? byTitle.get(titleKey) : undefined);

    if (!existing) {
      kept.add(item);
      byUrl.set(urlKey, item);
      if (titleKey.length >= 12) byTitle.set(titleKey, item);
      continue;
    }

    const winner = preferred(existing, item);
    const loser = winner === existing ? item : existing;
    const merged: FeedItem = {
      ...winner,
      topics: unique([...winner.topics, ...loser.topics]),
      labs: unique([...winner.labs, ...loser.labs]),
      ...(winner.excerpt || !loser.excerpt || loser.lane === "community" ? {} : { excerpt: loser.excerpt }),
      ...(winner.hn ?? loser.hn ? { hn: bestHn(winner.hn, loser.hn) } : {}),
    };
    kept.delete(existing);
    kept.add(merged);
    for (const [map, key] of [
      [byUrl, urlKey],
      [byUrl, canonicalUrl(existing.url)],
      [byTitle, titleKey],
      [byTitle, normalizeTitle(existing.title)],
    ] as const) {
      if (map === byTitle && key.length < 12) continue;
      map.set(key, merged);
    }
  }
  return sortItems([...kept]);
}

function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

function bestHn(a: FeedItem["hn"], b: FeedItem["hn"]): NonNullable<FeedItem["hn"]> {
  if (a && b) return a.points >= b.points ? a : b;
  return (a ?? b)!;
}

// ───────────────────────────────────────────────────────────── network

export type FetchOptions = {
  userAgent: string;
  timeoutMs?: number;
};

/** Read at most `maxBytes` of a response body as text, then stop the download. */
async function readHead(response: Response, maxBytes: number): Promise<string> {
  if (!response.body) return (await response.text()).slice(0, maxBytes);
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8");
  let text = "";
  let bytes = 0;
  try {
    while (bytes < maxBytes) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
  } finally {
    reader.cancel().catch(() => {});
  }
  return text;
}

/** Fetch and parse one RSS/Atom source. Throws on network errors, bad status or an unparseable body. */
export async function fetchRssEntries(source: Source, options: FetchOptions): Promise<RawEntry[]> {
  const response = await fetch(source.feed, {
    headers: {
      "User-Agent": options.userAgent,
      Accept: "application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.8, */*;q=0.5",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(options.timeoutMs ?? 8000),
  });
  if (!response.ok) {
    response.body?.cancel().catch(() => {});
    throw new Error(`HTTP ${response.status}`);
  }
  const text = await readHead(response, MAX_BODY_BYTES);
  const entries = parseFeed(text, ENTRIES_PER_SOURCE);
  if (entries.length === 0) throw new Error("no entries found");
  return entries;
}

async function fetchJson(source: Source, options: FetchOptions): Promise<unknown> {
  const response = await fetch(source.feed, {
    headers: { "User-Agent": options.userAgent, Accept: "application/json" },
    signal: AbortSignal.timeout(options.timeoutMs ?? 8000),
  });
  if (!response.ok) {
    response.body?.cancel().catch(() => {});
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

/** Fetch recent popular stories from the public Hacker News Search API. */
export async function fetchHnHits(source: Source, options: FetchOptions): Promise<HnHit[]> {
  const data = (await fetchJson(source, options)) as { hits?: HnHit[] };
  if (!Array.isArray(data.hits)) throw new Error("unexpected response");
  return data.hits;
}

/** Fetch an organisation's newest models from the public Hugging Face API. */
export async function fetchHfModels(source: Source, options: FetchOptions): Promise<HfModel[]> {
  const data = await fetchJson(source, options);
  if (!Array.isArray(data)) throw new Error("unexpected response");
  return data as HfModel[];
}

async function readSource(source: Source, options: FetchOptions, now: Date): Promise<{ items: FeedItem[]; models?: LabModel[] }> {
  switch (source.kind) {
    case "hn":
      return { items: normalizeHnHits(source, await fetchHnHits(source, options), now) };
    case "hf": {
      const models = await fetchHfModels(source, options);
      return { items: normalizeEntries(source, hfEntries(models), now), models: labModels(source, models, now) };
    }
    case "rss":
      return { items: normalizeEntries(source, await fetchRssEntries(source, options), now) };
  }
}

function errorMessage(error: unknown): string {
  if (error instanceof Error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") return "timed out";
    return error.message.slice(0, 120);
  }
  return "failed";
}

/**
 * Fetch every source in parallel and build the feed. A source that fails is
 * reported in `status` and contributes nothing; it never fails the whole run.
 */
export async function aggregate(sources: Source[], options: FetchOptions, now: Date = new Date()): Promise<FeedData> {
  const results = await Promise.all(
    sources.map(async (source): Promise<{ status: SourceStatus; items: FeedItem[]; models?: LabModel[] }> => {
      try {
        const { items, models } = await readSource(source, options, now);
        return { status: { id: source.id, ok: true, count: items.length, latest: items[0]?.published }, items, models };
      } catch (error) {
        return { status: { id: source.id, ok: false, count: 0, error: errorMessage(error) }, items: [] };
      }
    }),
  );
  return {
    fetchedAt: now.toISOString(),
    items: mergeItems(results.flatMap((r) => r.items)),
    models: results.flatMap((r) => r.models ?? []),
    status: results.map((r) => r.status),
  };
}
