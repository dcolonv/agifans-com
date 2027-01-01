import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, Wide } from "@/components/Page";
import { labLabel, labs } from "@/data/labs";
import { getFeed } from "@/lib/feed";
import { HAND_PAGES } from "@/lib/pages";
import { breadcrumbLd, collectionLd, handMeta } from "@/lib/seo";

const { title, description } = HAND_PAGES["/labs"];

export const metadata = handMeta("/labs");

/** The first sentence of a profile, ending in exactly one full stop (a one-sentence profile already has its own). */
function firstSentence(text: string): string {
  return `${text.split(". ")[0].replace(/\.$/, "")}.`;
}

export default async function LabsPage() {
  const feed = await getFeed();
  return (
    <Wide>
      <JsonLd
        data={[
          collectionLd(title, description, "/labs", {
            dateModified: feed.fetchedAt,
            ownPages: labs.map((lab) => ({ name: lab.title, path: `/labs/${lab.id}` })),
          }),
          breadcrumbLd([["Labs", "/labs"]]),
        ]}
      />
      <PageHeader
        trail={[{ label: "Labs" }]}
        title={title}
        intro={
          <p>
            {labs.length} labs and companies that set the pace in AI. Each page has a short profile, where the lab publishes, what it has posted itself,
            and what everyone else is writing about it. Items are matched to a lab by the names of the company and its products; the rules are on the{" "}
            <Link href="/how-it-works" className="text-link">
              how it works
            </Link>{" "}
            page.
          </p>
        }
      />
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab) => {
          const tagged = feed.items.filter((i) => i.labs.includes(lab.id));
          const latest = tagged[0];
          return (
            <li key={lab.id} className="flex flex-col rounded-md border border-rule bg-card p-4">
              <h2 className="font-serif text-2xl leading-tight font-semibold">
                <Link href={`/labs/${lab.id}`} className="quiet-link text-ink">
                  {labLabel(lab)}
                </Link>
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-snug text-muted">{firstSentence(lab.profile[0])}</p>
              {latest ? (
                <p className="mt-3 border-t border-rule pt-3 text-[0.9375rem] leading-snug">
                  <span className="label mb-1 block text-muted">Latest · {latest.sourceName}</span>
                  <a href={latest.url} target="_blank" rel="noopener" className="headline">
                    {latest.title}
                  </a>
                </p>
              ) : null}
              <p className="label mt-auto pt-4 text-muted">
                <Link href={`/labs/${lab.id}`} className="quiet-link text-accent">
                  {tagged.length} {tagged.length === 1 ? "item" : "items"} in the last 30 days →
                </Link>
              </p>
            </li>
          );
        })}
      </ul>
    </Wide>
  );
}
