"use client";

import { Fragment, useDeferredValue, useId, useMemo, useSyncExternalStore, type ReactNode } from "react";

/**
 * The feed list. The server renders every row, so the page works without
 * JavaScript; in the browser this component adds three things:
 *   - a headline filter, mirrored to ?q= so a filtered view can be shared,
 *   - relative times that stay current,
 *   - a marker on items published since the visitor's last visit.
 * Browser-only state is read through useSyncExternalStore, so the first client
 * render matches the server HTML and then updates.
 */

export type ViewItem = {
  id: string;
  title: string;
  url: string;
  source: string;
  lane: string;
  published: string;
  excerpt?: string;
  hn?: { points: number; url: string };
};

export type ViewGroup = { day: string; label: string; items: ViewItem[] };

type Props = {
  groups: ViewGroup[];
  /** When the server built this list (ISO). Relative times start from here. */
  renderedAt: string;
  /** Show the lane label on each row (off on a lane's own page). */
  showLane?: boolean;
  /** Rendered once, after the second day group (an ad slot). */
  midSlot?: ReactNode;
  /** Show the filter box and the new-since line. */
  tools?: boolean;
  /** Heading level of the day headings: 2 at the top of a page, 3 under a section heading. */
  headingLevel?: 2 | 3;
  emptyText?: string;
};

// ── time: the current minute ────────────────────────────────────────────────

function subscribeMinute(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}
const currentMinute = () => Math.floor(Date.now() / 60_000);

function ago(iso: string, nowMinute: number): string {
  const minutes = Math.max(0, nowMinute - Math.floor(Date.parse(iso) / 60_000));
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

function agoLong(iso: string, nowMinute: number): string {
  const short = ago(iso, nowMinute);
  if (short === "now") return "just now";
  const n = parseInt(short, 10);
  const unit = short.endsWith("m") ? "minute" : short.endsWith("h") ? "hour" : "day";
  return `${n} ${unit}${n === 1 ? "" : "s"} ago`;
}

// ── last visit: remembered in this browser only ─────────────────────────────

const LAST_SEEN_KEY = "agifans:lastSeen:v1";
const BASELINE_KEY = "agifans:visitBaseline:v1";
let baseline: string | null | undefined;

function subscribeBaseline() {
  if (baseline === undefined) {
    try {
      // The baseline is fixed for the whole browser session, so moving between
      // pages keeps the same "new" markers; the stored time moves forward.
      const session = window.sessionStorage.getItem(BASELINE_KEY);
      if (session !== null) {
        baseline = session === "none" ? null : session;
      } else {
        baseline = window.localStorage.getItem(LAST_SEEN_KEY);
        window.sessionStorage.setItem(BASELINE_KEY, baseline ?? "none");
      }
      window.localStorage.setItem(LAST_SEEN_KEY, new Date().toISOString());
    } catch {
      baseline = null; // storage unavailable (private mode, blocked): no markers
    }
  }
  return () => {};
}
const getBaseline = () => baseline ?? null;
const getServerBaseline = () => null;

// ── filter text: mirrored to ?q= ────────────────────────────────────────────

let query: string | null = null;
const queryListeners = new Set<() => void>();
let urlTimer: number | undefined;

function subscribeQuery(onChange: () => void) {
  const fromUrl = () => {
    query = new URLSearchParams(window.location.search).get("q") ?? "";
    onChange();
  };
  query = new URLSearchParams(window.location.search).get("q") ?? "";
  queryListeners.add(onChange);
  window.addEventListener("popstate", fromUrl);
  return () => {
    queryListeners.delete(onChange);
    window.removeEventListener("popstate", fromUrl);
    window.clearTimeout(urlTimer);
    query = null;
  };
}
const getQuery = () => query ?? "";
const getServerQuery = () => "";

function setQuery(value: string) {
  query = value;
  queryListeners.forEach((listener) => listener());
  window.clearTimeout(urlTimer);
  urlTimer = window.setTimeout(() => {
    try {
      const url = new URL(window.location.href);
      if (value.trim()) url.searchParams.set("q", value.trim());
      else url.searchParams.delete("q");
      window.history.replaceState(window.history.state, "", url);
    } catch {
      // Some browsers rate-limit replaceState; the filter still works.
    }
  }, 250);
}

// ── component ───────────────────────────────────────────────────────────────

export function FeedView({ groups, renderedAt, showLane = true, midSlot, tools = true, headingLevel = 2, emptyText }: Props) {
  const DayHeading = headingLevel === 3 ? "h3" : "h2";
  const inputId = useId();
  const renderedMinute = Math.floor(Date.parse(renderedAt) / 60_000);
  const nowMinute = useSyncExternalStore(subscribeMinute, currentMinute, () => renderedMinute);
  const lastVisit = useSyncExternalStore(subscribeBaseline, getBaseline, getServerBaseline);
  const text = useSyncExternalStore(subscribeQuery, getQuery, getServerQuery);
  const deferredText = useDeferredValue(text);

  const total = useMemo(() => groups.reduce((n, g) => n + g.items.length, 0), [groups]);

  const visible = useMemo(() => {
    const words = deferredText.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return groups;
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          const haystack = `${item.title} ${item.source}`.toLowerCase();
          return words.every((word) => haystack.includes(word));
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, deferredText]);

  const shown = visible === groups ? total : visible.reduce((n, g) => n + g.items.length, 0);
  const filtering = visible !== groups;
  const newCount = useMemo(
    () => (lastVisit ? groups.reduce((n, g) => n + g.items.filter((i) => i.published > lastVisit).length, 0) : 0),
    [groups, lastVisit],
  );

  if (total === 0) {
    return <p className="rounded-md border border-rule bg-card px-4 py-6 text-muted">{emptyText ?? "Nothing here right now."}</p>;
  }

  return (
    <div>
      {tools ? (
        <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative sm:w-72">
            <label htmlFor={inputId} className="sr-only">
              Filter headlines
            </label>
            <input
              id={inputId}
              type="search"
              name="q"
              inputMode="search"
              autoComplete="off"
              spellCheck={false}
              value={text}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter headlines…"
              className="w-full rounded-md border border-rule bg-card px-3 py-2 text-[0.9375rem] text-ink placeholder:text-muted focus:border-ink"
            />
          </div>
          <p className="label text-muted" aria-live="polite">
            {filtering ? (
              <>
                {shown} of {total} headlines
              </>
            ) : lastVisit && newCount > 0 ? (
              <>
                <span className="text-accent">●</span> {newCount} new since your last visit ({agoLong(lastVisit, nowMinute)})
              </>
            ) : lastVisit ? (
              <>Nothing new since your last visit ({agoLong(lastVisit, nowMinute)})</>
            ) : (
              <>{total} headlines</>
            )}
          </p>
        </div>
      ) : null}

      {filtering && shown === 0 ? (
        <div className="rounded-md border border-rule bg-card px-4 py-6">
          <p className="text-ink">No headlines match “{deferredText.trim()}”.</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="label mt-3 rounded-full border border-ink px-3 py-1.5 text-ink hover:bg-ink hover:text-paper"
          >
            Clear filter
          </button>
        </div>
      ) : null}

      {visible.map((group, index) => (
        <Fragment key={group.day}>
          <section aria-labelledby={`${inputId}-${group.day}`} className="feed-day mt-6 first:mt-4">
            <DayHeading id={`${inputId}-${group.day}`} className="label flex items-center gap-3 text-muted">
              <span className="text-ink">{group.label}</span>
              <span className="h-px flex-1 bg-rule" aria-hidden="true" />
            </DayHeading>
            <ul className="mt-1 divide-y divide-rule">
              {group.items.map((item) => {
                const isNew = lastVisit !== null && item.published > lastVisit;
                return (
                  <li key={item.id} className="grid grid-cols-[2.6rem_1fr] gap-x-2 py-2.5 sm:grid-cols-[3.25rem_1fr]">
                    <div className="pt-[0.3rem] font-mono text-xs text-muted tabular-nums">
                      <time dateTime={item.published}>
                        {ago(item.published, nowMinute)}
                        <span className="sr-only"> ago</span>
                      </time>
                      {isNew ? (
                        <span className="ml-1 text-accent" title="New since your last visit">
                          ●<span className="sr-only"> new</span>
                        </span>
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <a href={item.url} target="_blank" rel="noopener" className="headline text-[1.0625rem] leading-snug sm:text-[1.125rem]">
                        {item.title}
                      </a>
                      <p className="label mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-muted">
                        <span className="text-ink">{item.source}</span>
                        {showLane ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.lane}</span>
                          </>
                        ) : null}
                        {item.hn ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <a href={item.hn.url} target="_blank" rel="noopener" className="quiet-link text-muted">
                              {item.hn.points} points on HN
                            </a>
                          </>
                        ) : null}
                      </p>
                      {item.excerpt ? <p className="mt-1.5 max-w-prose text-[0.9375rem] leading-relaxed text-muted">{item.excerpt}</p> : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
          {index === 1 ? midSlot : null}
        </Fragment>
      ))}
    </div>
  );
}
