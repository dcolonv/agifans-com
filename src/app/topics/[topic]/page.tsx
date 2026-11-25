import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { FeedList, RefreshLine } from "@/components/Feed";
import { GuideLinks } from "@/components/GuideLinks";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, Panel, Wide } from "@/components/Page";
import { topicById, topics } from "@/data/topics";
import { getFeed } from "@/lib/feed";
import { breadcrumbLd, collectionLd, pageMeta } from "@/lib/seo";
import { topicItems } from "@/lib/select";

// Every topic is listed in generateStaticParams and unknown slugs are rewritten to a
// 404 in next.config.ts, so waiting on `params` here never blocks a visitor.
export const instant = false;

export function generateStaticParams() {
  return topics.map((topic) => ({ topic: topic.id }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[topic]">) {
  const topic = topicById[(await params).topic];
  if (!topic) return {};
  return pageMeta({ title: topic.title, description: topic.description, path: `/topics/${topic.id}` });
}

export default async function TopicPage({ params }: PageProps<"/topics/[topic]">) {
  const topic = topicById[(await params).topic];
  if (!topic) notFound();

  const feed = await getFeed();
  const items = topicItems(feed.items, topic.id);
  const others = topics.filter((t) => t.id !== topic.id);

  return (
    <Wide>
      <JsonLd
        data={[
          collectionLd(topic.title, topic.description, `/topics/${topic.id}`, { dateModified: feed.fetchedAt }),
          breadcrumbLd([
            ["Topics", "/topics"],
            [topic.name, `/topics/${topic.id}`],
          ]),
        ]}
      />
      <PageHeader
        trail={[{ label: "Topics", href: "/topics" }, { label: topic.name }]}
        title={topic.title}
        intro={topic.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0">
          <RefreshLine feed={feed} />
          <FeedList
            feed={feed}
            items={items}
            excerpts
            midSlot={<AdSlot name="feed-mid" />}
            emptyText="Nothing under this topic in the last 30 days."
          />
        </div>

        <aside aria-label="About this topic" className="space-y-5">
          <Panel title="How items get here">
            <p className="text-sm leading-relaxed text-muted">{topic.rule}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              It is a keyword match, not a judgement, so expect the occasional stray.{" "}
              <Link href="/how-it-works" className="text-link">
                How the feed works
              </Link>
            </p>
          </Panel>

          <GuideLinks slugs={topic.guides} />

          <Panel title="Other topics">
            <ul className="space-y-2 text-[0.9375rem]">
              {others.map((other) => (
                <li key={other.id}>
                  <Link href={`/topics/${other.id}`} className="quiet-link text-ink">
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
    </Wide>
  );
}
