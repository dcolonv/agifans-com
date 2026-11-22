import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, Wide } from "@/components/Page";
import { GUIDE_CATEGORIES, guides } from "@/lib/guides";
import { breadcrumbLd, collectionLd, pageMeta } from "@/lib/seo";

const title = "AI guides: the background behind the headlines";
const description =
  "Plain-language guides to the ideas AI news assumes you know: AGI, LLMs, tokens, benchmarks, open weights, agents, RAG, safety terms and how to follow it all.";

export const metadata = pageMeta({ title, description, path: "/guides" });

const CATEGORY_INTRO: Record<(typeof GUIDE_CATEGORIES)[number], string> = {
  "Start here": "New to following AI? These set you up: a routine, the vocabulary, and the two questions everyone asks first.",
  "Reading the news": "How to judge what a headline is actually telling you.",
  "Under the hood": "How the technology works, at the level you need to follow the conversation and try things yourself.",
};

export default function GuidesPage() {
  return (
    <Wide>
      <JsonLd data={[collectionLd(title, description, "/guides"), breadcrumbLd([["Guides", "/guides"]])]} />
      <PageHeader
        trail={[{ label: "Guides" }]}
        title="Guides"
        intro={
          <p>
            AI headlines assume a lot. These guides explain the ideas behind them in plain language, and every specific claim links to where it
            comes from: the paper, the lab&apos;s own documentation, or the standard itself. For single terms, see the{" "}
            <Link href="/glossary" className="text-link">
              glossary
            </Link>
            .
          </p>
        }
      />
      {GUIDE_CATEGORIES.map((category) => {
        const list = guides.filter((g) => g.category === category);
        if (list.length === 0) return null;
        return (
          <section key={category} className="mt-12" aria-labelledby={`cat-${category.replace(/\s+/g, "-").toLowerCase()}`}>
            <div className="border-b border-ink pb-2">
              <h2 id={`cat-${category.replace(/\s+/g, "-").toLowerCase()}`} className="font-serif text-2xl leading-tight font-semibold tracking-tight">
                {category}
              </h2>
            </div>
            <p className="mt-2 text-[0.9375rem] text-muted">{CATEGORY_INTRO[category]}</p>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((guide) => (
                <li key={guide.slug} className="flex flex-col rounded-md border border-rule bg-card p-4">
                  <h3 className="font-serif text-xl leading-snug font-semibold">
                    <Link href={`/guides/${guide.slug}`} className="quiet-link text-ink">
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-snug text-muted">{guide.summary}</p>
                  <p className="label mt-auto pt-4 text-muted">{guide.minutes} min read</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Wide>
  );
}
