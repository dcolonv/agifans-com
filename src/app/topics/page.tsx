import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, Wide } from "@/components/Page";
import { topics } from "@/data/topics";
import { getFeed } from "@/lib/feed";
import { breadcrumbLd, collectionLd, pageMeta } from "@/lib/seo";
import { topicItems } from "@/lib/select";

const title = "AI news by topic";
const description =
  "AI news sorted by subject: model releases, agents and coding tools, open models and local AI, safety, policy and law, chips and compute, business and funding.";

export const metadata = pageMeta({ title, description, path: "/topics" });

export default async function TopicsPage() {
  const feed = await getFeed();
  return (
    <Wide>
      <JsonLd data={[collectionLd(title, description, "/topics"), breadcrumbLd([["Topics", "/topics"]])]} />
      <PageHeader
        trail={[{ label: "Topics" }]}
        title="Topics"
        intro={
          <p>
            Seven subjects that most AI news falls into. An item is filed under a topic when its headline matches that topic&apos;s keyword rule,
            which each page states in plain words. One item can appear under several topics.
          </p>
        }
      />
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {topics.map((topic) => {
          const items = topicItems(feed.items, topic.id);
          return (
            <li key={topic.id} className="flex flex-col rounded-md border border-rule bg-card p-4">
              <h2 className="font-serif text-2xl leading-tight font-semibold">
                <Link href={`/topics/${topic.id}`} className="quiet-link text-ink">
                  {topic.name}
                </Link>
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-snug text-muted">{topic.about[0]}</p>
              {items[0] ? (
                <p className="mt-3 border-t border-rule pt-3 text-[0.9375rem] leading-snug">
                  <span className="label mb-1 block text-muted">Latest · {items[0].sourceName}</span>
                  <a href={items[0].url} target="_blank" rel="noopener" className="headline">
                    {items[0].title}
                  </a>
                </p>
              ) : null}
              <p className="label mt-auto pt-4">
                <Link href={`/topics/${topic.id}`} className="quiet-link text-accent">
                  See all {topic.name.toLowerCase()} headlines →
                </Link>
              </p>
            </li>
          );
        })}
      </ul>
    </Wide>
  );
}
