import Link from "next/link";
import { notFound } from "next/navigation";
import { FeedList, RefreshLine } from "@/components/Feed";
import { GuideLinks } from "@/components/GuideLinks";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, Panel, SectionTitle, Wide } from "@/components/Page";
import { labById, labs } from "@/data/labs";
import { getFeed } from "@/lib/feed";
import { breadcrumbLd, collectionLd, pageMeta } from "@/lib/seo";
import { labItems } from "@/lib/select";

// Every lab is listed in generateStaticParams and unknown slugs are rewritten to a
// 404 in next.config.ts, so waiting on `params` here never blocks a visitor.
export const instant = false;

export function generateStaticParams() {
  return labs.map((lab) => ({ lab: lab.id }));
}

export async function generateMetadata({ params }: PageProps<"/labs/[lab]">) {
  const lab = labById[(await params).lab];
  if (!lab) return {};
  return pageMeta({ title: lab.title, description: lab.description, path: `/labs/${lab.id}` });
}

export default async function LabPage({ params }: PageProps<"/labs/[lab]">) {
  const lab = labById[(await params).lab];
  if (!lab) notFound();

  const feed = await getFeed();
  const { own, coverage } = labItems(feed.items, lab.id);
  const others = labs.filter((l) => l.id !== lab.id);

  return (
    <Wide>
      <JsonLd
        data={[
          collectionLd(lab.title, lab.description, `/labs/${lab.id}`),
          breadcrumbLd([
            ["Labs", "/labs"],
            [lab.name, `/labs/${lab.id}`],
          ]),
        ]}
      />
      <PageHeader
        trail={[{ label: "Labs", href: "/labs" }, { label: lab.name }]}
        title={lab.title}
        intro={lab.profile.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 space-y-12">
          <RefreshLine feed={feed} />

          {own.length > 0 ? (
            <section aria-labelledby="own">
              <SectionTitle id="own">From {lab.name}</SectionTitle>
              <p className="mt-1 text-[0.9375rem] text-muted">The lab’s own posts, newest first.</p>
              <FeedList feed={feed} items={own} excerpts tools={false} headingLevel={3} />
            </section>
          ) : null}

          <section aria-labelledby="coverage">
            <SectionTitle id="coverage">Coverage of {lab.name}</SectionTitle>
            <p className="mt-1 text-[0.9375rem] text-muted">
              Headlines from every other source that mention {lab.name} or its products, from the last 30 days.
            </p>
            <FeedList
              feed={feed}
              items={coverage}
              excerpts
              headingLevel={3}
              emptyText={`Nothing mentioning ${lab.name} in the last 30 days.`}
            />
          </section>
        </div>

        <aside aria-label={`About ${lab.name}`} className="space-y-5">
          <Panel title={`Where ${lab.name} publishes`}>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {lab.publishes.map((place) => (
                <li key={place.url}>
                  <a href={place.url} target="_blank" rel="noopener" className="text-link">
                    {place.label}
                  </a>
                  {place.feed ? <span className="label ml-2 text-muted">has a feed</span> : null}
                  {place.note ? <span className="label ml-2 text-muted">{place.note}</span> : null}
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-rule pt-3 text-sm leading-snug text-muted">{lab.howWeFollow}</p>
          </Panel>

          <GuideLinks slugs={lab.guides} title="Useful background" />

          <Panel title="Other labs">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[0.9375rem]">
              {others.map((other) => (
                <li key={other.id}>
                  <Link href={`/labs/${other.id}`} className="quiet-link text-ink">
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
