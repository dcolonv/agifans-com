import type { LaneId } from "../data/lanes.ts";
import { sourceById } from "../data/sources.ts";
import type { FeedData, FeedItem } from "./aggregate.ts";

/**
 * Choosing which items a page shows. Pure functions over the aggregated list,
 * which is already sorted newest first.
 */

const DAY_MS = 86_400_000;
export const DEFAULT_CAP = 8;
export const FRONT_PAGE_DAYS = 7;
export const FRONT_PAGE_MAX = 150;
export const LIST_MAX = 100;

function capOf(item: FeedItem): number {
  return sourceById[item.source]?.cap ?? DEFAULT_CAP;
}

/** Keep at most `capFor(item)` items per source, preserving order. */
export function capPerSource(items: FeedItem[], capFor: (item: FeedItem) => number = capOf): FeedItem[] {
  const counts = new Map<string, number>();
  const out: FeedItem[] = [];
  for (const item of items) {
    const n = counts.get(item.source) ?? 0;
    if (n >= capFor(item)) continue;
    counts.set(item.source, n + 1);
    out.push(item);
  }
  return out;
}

function within(items: FeedItem[], now: Date, days: number): FeedItem[] {
  const oldest = new Date(now.getTime() - days * DAY_MS).toISOString();
  return items.filter((i) => i.published >= oldest);
}

/** The front page: the last 7 days, capped per source, at most 150 items. */
export function frontPage(items: FeedItem[], now: Date): FeedItem[] {
  return capPerSource(within(items, now, FRONT_PAGE_DAYS)).slice(0, FRONT_PAGE_MAX);
}

/** One lane. Sources get twice their usual cap, since the page is only about them. */
export function laneItems(items: FeedItem[], lane: LaneId): FeedItem[] {
  return capPerSource(
    items.filter((i) => i.lane === lane),
    (i) => capOf(i) * 2,
  ).slice(0, LIST_MAX);
}

/** Items tagged with a topic. */
export function topicItems(items: FeedItem[], topic: string): FeedItem[] {
  return capPerSource(items.filter((i) => i.topics.includes(topic))).slice(0, LIST_MAX);
}

/** The same, with the models read from Hugging Face apart from the headlines. The models are few, so they are not capped. */
export function topicModelsAndNews(items: FeedItem[], topic: string): { models: FeedItem[]; news: FeedItem[] } {
  const isModel = (i: FeedItem) => sourceById[i.source]?.kind === "hf";
  return {
    models: items.filter((i) => i.topics.includes(topic) && isModel(i)),
    news: topicItems(
      items.filter((i) => !isModel(i)),
      topic,
    ),
  };
}

/**
 * A lab's page with its one-year model list, for labs read from Hugging Face. Recent
 * models are in that list already, so they are taken out of the lab's own posts.
 */
export function labPage(feed: Pick<FeedData, "items" | "models">, lab: string) {
  const { own, coverage } = labItems(feed.items, lab);
  const models = feed.models.filter((m) => m.lab === lab);
  return { models, own: models.length > 0 ? own.filter((i) => sourceById[i.source]?.kind !== "hf") : own, coverage };
}

/** A lab's page: what it published itself, and what others wrote that mentions it. */
export function labItems(items: FeedItem[], lab: string): { own: FeedItem[]; coverage: FeedItem[] } {
  const tagged = items.filter((i) => i.labs.includes(lab));
  const own = tagged.filter((i) => sourceById[i.source]?.lab === lab);
  const coverage = tagged.filter((i) => sourceById[i.source]?.lab !== lab);
  return { own: own.slice(0, 30), coverage: capPerSource(coverage).slice(0, 80) };
}

export type DayGroup = { day: string; items: FeedItem[] };

/** Group consecutive items by UTC day (YYYY-MM-DD), keeping order. */
export function groupByDay(items: FeedItem[]): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const item of items) {
    const day = item.published.slice(0, 10);
    const last = groups[groups.length - 1];
    if (last && last.day === day) last.items.push(item);
    else groups.push({ day, items: [item] });
  }
  return groups;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "Sunday, 22 November" heading for a YYYY-MM-DD day (UTC); adds the year when it differs from `now`. */
export function dayLabel(day: string, now: Date): string {
  const date = new Date(`${day}T12:00:00Z`);
  const label = `${WEEKDAYS[date.getUTCDay()]}, ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
  return date.getUTCFullYear() === now.getUTCFullYear() ? label : `${label} ${date.getUTCFullYear()}`;
}

/** Count of items per key, e.g. per topic or lab. */
export function countBy(items: FeedItem[], keys: (item: FeedItem) => string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of items) for (const key of keys(item)) counts[key] = (counts[key] ?? 0) + 1;
  return counts;
}
