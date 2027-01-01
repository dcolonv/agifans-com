import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { FeedList, RefreshLine } from "@/components/Feed";
import { GuideLinks } from "@/components/GuideLinks";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, Panel, SectionTitle, Wide } from "@/components/Page";
import { labById, labLabel, labs, type Lab } from "@/data/labs";
import { sources } from "@/data/sources";
import { getFeed } from "@/lib/feed";
import { formatDate } from "@/lib/guides";
import { breadcrumbLd, collectionLd, faqLd, pageMeta, type FaqItem } from "@/lib/seo";
import { labPage } from "@/lib/select";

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

/**
 * The two questions people bring to a lab page, answered from the same data the
 * page is built from: the lab's entry in labs.ts and its feeds in sources.ts.
 */
function labFaq(lab: Lab): FaqItem[] {
  const ownSources = sources.filter((s) => s.lab === lab.id);
  const officialFeeds = ownSources.filter((s) => s.kind === "rss" && !s.generated);
  const addresses =
    officialFeeds.length > 0
      ? ` Feed ${officialFeeds.length === 1 ? "address" : "addresses"}: ${officialFeeds.map((s) => `${s.name}, ${s.feed}`).join("; ")}.`
      : "";
  // "Partly" is for a lab with an official feed for one of its sites and none for another.
  const someWithout = lab.publishes.some((place) => place.note === "no RSS feed");
  const short = lab.unreadFeed ? "Partly." : officialFeeds.length === 0 ? "No." : someWithout ? "Partly." : "Yes.";
  const hasModels = ownSources.some((s) => s.kind === "hf");
  const hasPosts = ownSources.some((s) => s.kind !== "hf");
  const ownKind = [
    hasModels ? "models from the lab’s own Hugging Face page, from the past year" : "",
    hasPosts ? `${lab.name}’s own posts` : "",
  ].filter(Boolean);
  const coverage = `headlines from every other source whose title or summary names ${lab.name} or one of its products, from the last 30 days`;
  return [
    {
      q: `Does ${lab.name} have an RSS feed?`,
      a: `${short} ${lab.howWeFollow}${addresses}`,
    },
    {
      q: `What counts as ${lab.name} news on this page?`,
      a:
        ownSources.length > 0
          ? `${ownKind.length + 1 === 3 ? "Three" : "Two"} kinds of item: ${ownKind.join("; ")}; and ${coverage}. The match is by keyword, not by judgement, so an unrelated headline can slip in.`
          : `Coverage only: ${coverage}. The match is by keyword, not by judgement, so an unrelated headline can slip in.`,
    },
  ];
}

export default async function LabPage({ params }: PageProps<"/labs/[lab]">) {
  const lab = labById[(await params).lab];
  if (!lab) notFound();

  const feed = await getFeed();
  const { models, own, coverage } = labPage(feed, lab.id);
  const others = labs.filter((l) => l.id !== lab.id);
  const faq = labFaq(lab);

  return (
    <Wide>
      <JsonLd
        data={[
          collectionLd(lab.title, lab.description, `/labs/${lab.id}`, {
            dateModified: feed.fetchedAt,
            about: { "@type": "Organization", name: lab.name },
          }),
          breadcrumbLd([
            ["Labs", "/labs"],
            [lab.name, `/labs/${lab.id}`],
          ]),
          faqLd(faq),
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

          {models.length > 0 ? (
            <section aria-labelledby="models">
              <SectionTitle id="models">Models from {lab.name}</SectionTitle>
              <p className="mt-1 text-[0.9375rem] text-muted">
                The newest on its Hugging Face page from the past year. The date is the day the model’s page was created, which is usually within a week
                of the launch but can be a month off.
              </p>
              <ul className="mt-4 border-t border-rule">
                {models.map((model) => (
                  <li key={model.url} className="flex flex-col gap-x-6 border-b border-rule py-2.5 sm:flex-row sm:items-baseline">
                    <time dateTime={model.created} className="label shrink-0 text-muted sm:w-40">
                      {formatDate(model.created)}
                    </time>
                    <a href={model.url} target="_blank" rel="noopener" className="headline min-w-0 text-[1.0625rem] leading-snug break-words">
                      {model.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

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

          <Faq
            id="questions"
            title={`Questions about this page`}
            items={faq}
            after={
              <>
                Every feed address this site reads is on the{" "}
                <Link href="/sources" className="text-link">
                  sources page
                </Link>
                , and the working feeds of other labs are in{" "}
                <Link href="/guides/ai-news-rss-feeds" className="text-link">
                  AI news RSS feeds that work
                </Link>
                .
              </>
            }
          />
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
                    {labLabel(other)}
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
