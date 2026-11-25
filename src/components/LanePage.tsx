import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { FeedList, RefreshLine } from "@/components/Feed";
import { GuideLinks } from "@/components/GuideLinks";
import { JsonLd } from "@/components/JsonLd";
import { LaneTabs } from "@/components/LaneTabs";
import { PageHeader, Panel, SectionTitle, Wide } from "@/components/Page";
import { laneById, type LaneId } from "@/data/lanes";
import { sources } from "@/data/sources";
import { topicById } from "@/data/topics";
import { getFeed } from "@/lib/feed";
import { breadcrumbLd, collectionLd, pageMeta } from "@/lib/seo";
import { laneItems } from "@/lib/select";

export function laneMeta(id: LaneId) {
  const lane = laneById[id];
  return pageMeta({ title: lane.title, description: lane.description, path: `/${lane.id}` });
}

/** One lane of the feed. Each lane has its own route file that renders this. */
export async function LanePage({ id }: { id: LaneId }) {
  const lane = laneById[id];
  const feed = await getFeed();
  const items = laneItems(feed.items, id);
  const laneSources = sources.filter((s) => s.lane === id);

  return (
    <Wide>
      <JsonLd
        data={[
          collectionLd(lane.title, lane.description, `/${lane.id}`, { dateModified: feed.fetchedAt }),
          breadcrumbLd([[lane.name, `/${lane.id}`]]),
        ]}
      />
      <PageHeader
        kicker={`${lane.name} lane`}
        title={lane.title}
        intro={
          <>
            {lane.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="text-ink">
              <span className="label mr-2 text-accent">How to weigh it</span>
              {lane.weigh}
            </p>
          </>
        }
      />

      <div className="mt-6">
        <LaneTabs active={id} />
      </div>
      <div className="mt-4">
        <RefreshLine feed={feed} />
      </div>

      <div className="mt-2 max-w-4xl">
        <FeedList
          feed={feed}
          items={items}
          excerpts
          showLane={false}
          midSlot={<AdSlot name="feed-mid" />}
          emptyText="Nothing in this lane in the last 30 days."
        />
      </div>

      <section className="mt-14 max-w-4xl" aria-labelledby="lane-sources">
        <SectionTitle id="lane-sources">Sources in this lane</SectionTitle>
        <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {laneSources.map((source) => (
            <li key={source.id}>
              <a href={source.site} target="_blank" rel="noopener" className="text-link font-medium">
                {source.name}
              </a>
              <p className="mt-0.5 text-[0.9375rem] leading-snug text-muted">{source.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.9375rem] text-muted">
          Feed addresses and the state of each source at the last refresh are on the{" "}
          <Link href="/sources" className="text-link">
            sources page
          </Link>
          .
        </p>
      </section>

      <div className="mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
        <GuideLinks slugs={lane.guides} title="Guides for reading this lane" />
        <Panel title="The same news, sorted another way">
          <ul className="space-y-2.5 text-[0.9375rem]">
            {lane.topics.map((id) => (
              <li key={id}>
                <Link href={`/topics/${id}`} className="text-link">
                  {topicById[id].title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/labs" className="text-link">
                News by lab
              </Link>
              <span className="text-muted">: one company at a time</span>
            </li>
          </ul>
        </Panel>
      </div>
    </Wide>
  );
}
