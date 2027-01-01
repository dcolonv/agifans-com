import Link from "next/link";
import { labLabel, labs } from "@/data/labs";
import { topics } from "@/data/topics";
import type { FeedItem } from "@/lib/aggregate";
import { guides } from "@/lib/guides";
import { countBy } from "@/lib/select";
import { AdSlot } from "./AdSlot";
import { NewsletterSignup } from "./NewsletterSignup";
import { Panel } from "./Page";

/** The front page side panel: ways into the rest of the site. `items` are the items currently on the page. */
export function Sidebar({ items }: { items: FeedItem[] }) {
  const labCounts = countBy(items, (i) => i.labs);
  const topicCounts = countBy(items, (i) => i.topics);
  const startHere = guides.filter((g) => g.category === "Start here").slice(0, 4);

  return (
    <aside aria-label="Explore" className="space-y-5">
      <NewsletterSignup />

      <Panel title="Follow a lab">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[0.9375rem] lg:grid-cols-1">
          {labs.map((lab) => (
            <li key={lab.id} className="flex items-baseline justify-between gap-2">
              <Link href={`/labs/${lab.id}`} className="quiet-link text-ink">
                {labLabel(lab)}
              </Link>
              <span className="font-mono text-xs text-muted tabular-nums" title={`${labCounts[lab.id] ?? 0} headlines on this page`}>
                {labCounts[lab.id] ?? 0}
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Topics">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[0.9375rem] lg:grid-cols-1">
          {topics.map((topic) => (
            <li key={topic.id} className="flex items-baseline justify-between gap-2">
              <Link href={`/topics/${topic.id}`} className="quiet-link text-ink">
                {topic.name}
              </Link>
              <span className="font-mono text-xs text-muted tabular-nums" title={`${topicCounts[topic.id] ?? 0} headlines on this page`}>
                {topicCounts[topic.id] ?? 0}
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      {startHere.length > 0 ? (
        <Panel title="Start here">
          <ul className="space-y-3">
            {startHere.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`} className="quiet-link font-serif text-[1.0625rem] leading-snug font-medium text-ink">
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <Link href="/guides" className="text-link">
              All guides
            </Link>{" "}
            ·{" "}
            <Link href="/glossary" className="text-link">
              Glossary
            </Link>
          </p>
        </Panel>
      ) : null}

      <Panel title="Take the feed with you">
        <ul className="space-y-2 text-[0.9375rem]">
          <li>
            <a href="/feed.xml" className="text-link">
              This page as RSS
            </a>
          </li>
          <li>
            <a href="/sources.opml" className="text-link">
              Every source as OPML
            </a>{" "}
            <span className="text-muted">for your own reader</span>
          </li>
          <li>
            <Link href="/connect" className="text-link">
              Connect your AI assistant
            </Link>{" "}
            <span className="text-muted">over MCP</span>
          </li>
          <li>
            <Link href="/sources" className="text-link">
              The full source list
            </Link>
          </li>
        </ul>
      </Panel>

      <AdSlot name="sidebar" className="hidden lg:block" />
    </aside>
  );
}
