import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, SectionTitle, Wide } from "@/components/Page";
import { lanes } from "@/data/lanes";
import { sources, type Source } from "@/data/sources";
import type { SourceStatus } from "@/lib/aggregate";
import { getFeed } from "@/lib/feed";
import { formatDate } from "@/lib/guides";
import { breadcrumbLd, collectionLd, pageMeta } from "@/lib/seo";
import { displayHost } from "@/lib/url";

const title = "Sources: every feed behind AGI Fans";
const description =
  "The full list of AI news sources this site reads, with each one's RSS feed address, grouped by kind. Download them all as an OPML file for your own feed reader.";

export const metadata = pageMeta({ title, description, path: "/sources" });

function statusText(source: Source, status: SourceStatus | undefined): { text: string; ok: boolean } {
  if (!status) return { text: "Not checked yet", ok: true };
  if (!status.ok) return { text: "No response at the last refresh", ok: false };
  if (status.count === 0) {
    return { text: source.filter === "ai" ? "Answered · no AI stories in the last 30 days" : "Answered · nothing new in the last 30 days", ok: true };
  }
  const latest = status.latest ? ` · latest ${formatDate(status.latest.slice(0, 10))}` : "";
  return { text: `${status.count} ${status.count === 1 ? "item" : "items"} in the last 30 days${latest}`, ok: true };
}

export default async function SourcesPage() {
  const feed = await getFeed();
  const statusById = Object.fromEntries(feed.status.map((s) => [s.id, s]));
  const rssCount = sources.filter((s) => s.kind === "rss").length;

  return (
    <Wide>
      <JsonLd data={[collectionLd(title, description, "/sources"), breadcrumbLd([["Sources", "/sources"]])]} />
      <PageHeader
        trail={[{ label: "Sources" }]}
        title="Sources"
        intro={
          <>
            <p>
              Everything on this site comes from the {sources.length} sources below: {rssCount} public RSS and Atom feeds and the Hacker News search
              API. Each feed address was fetched and read before it was added, and each line shows what the source returned at the last hourly
              refresh.
            </p>
            <p>
              The list is yours to take. Import the OPML file into any feed reader to follow every source directly, or subscribe to the combined
              feed of this site&apos;s front page.
            </p>
          </>
        }
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="/sources.opml"
          className="label rounded-full border border-ink bg-ink px-4 py-2 text-paper no-underline hover:border-accent hover:bg-accent"
        >
          Download all feeds (OPML)
        </a>
        <a href="/feed.xml" className="label rounded-full border border-ink px-4 py-2 text-ink no-underline hover:bg-ink hover:text-paper">
          Combined front-page RSS
        </a>
        <Link
          href="/guides/ai-news-rss-feeds"
          className="label rounded-full border border-rule bg-card px-4 py-2 text-ink no-underline hover:border-ink"
        >
          How to use these feeds
        </Link>
      </div>

      <nav aria-label="Jump to a lane" className="mt-8">
        <ul className="label flex flex-wrap gap-x-5 gap-y-2 text-muted">
          {lanes.map((lane) => (
            <li key={lane.id}>
              <a href={`#${lane.id}`} className="quiet-link">
                {lane.name} ({sources.filter((s) => s.lane === lane.id).length})
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {lanes.map((lane) => (
        <section key={lane.id} id={lane.id} aria-labelledby={`${lane.id}-title`} className="mt-12 scroll-mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-2">
            <SectionTitle id={`${lane.id}-title`}>{lane.name}</SectionTitle>
            <Link href={`/${lane.id}`} className="label quiet-link text-accent">
              Read this lane →
            </Link>
          </div>
          <p className="mt-2 max-w-3xl text-[0.9375rem] text-muted">{lane.weigh}</p>
          <ul className="divide-y divide-rule">
            {sources
              .filter((s) => s.lane === lane.id)
              .map((source) => {
                const status = statusText(source, statusById[source.id]);
                return (
                  <li key={source.id} id={source.id} className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    <div>
                      <h3 className="text-[1.0625rem] font-medium">
                        <a href={source.site} target="_blank" rel="noopener" className="text-link">
                          {source.name}
                        </a>
                      </h3>
                      <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{source.description}</p>
                      {source.generated ? <p className="mt-1 text-sm leading-snug text-muted">{source.generated}</p> : null}
                    </div>
                    <div className="text-sm">
                      <p className="break-all">
                        <span className="label mr-2 text-muted">{source.kind === "hn" ? "API" : "Feed"}</span>
                        <a href={source.feed} rel="noopener nofollow" className="quiet-link font-mono text-[0.8125rem] text-ink">
                          {source.kind === "hn" ? `${displayHost(source.feed)}/api/v1/search_by_date` : source.feed.replace(/^https?:\/\//, "")}
                        </a>
                      </p>
                      <p className={`label mt-1.5 ${status.ok ? "text-muted" : "text-accent"}`}>{status.text}</p>
                    </div>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}

      <section className="mt-14 max-w-3xl space-y-3 text-[0.9375rem] leading-relaxed text-muted" aria-labelledby="notes-title">
        <SectionTitle id="notes-title">Notes</SectionTitle>
        <p>
          Feed addresses were last checked by hand on {formatDate(sources[0].verified)}. A source that stops answering simply drops out of the pages
          until it comes back.
        </p>
        <p>
          Some labs publish no feed at all. Anthropic is the main one: its posts reach this site through a feed generated by the open-source project{" "}
          <a href="https://github.com/Olshansk/rss-feeds" target="_blank" rel="noopener" className="text-link">
            Olshansk/rss-feeds
          </a>
          , and only links that point to anthropic.com are accepted from it. Meta&apos;s AI blog and xAI have no working feed, so those labs appear
          here through other sources&apos; coverage.
        </p>
        <p>
          Run a publication listed here and want it changed or removed? Or know a source that belongs here?{" "}
          <Link href="/contact" className="text-link">
            Get in touch
          </Link>
          .
        </p>
      </section>
    </Wide>
  );
}
