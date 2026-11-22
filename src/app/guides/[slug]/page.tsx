import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { Disclosure } from "@/components/Disclosure";
import { JsonLd } from "@/components/JsonLd";
import { Markdown, splitAfterFirstSection } from "@/components/Markdown";
import { Breadcrumbs, Narrow } from "@/components/Page";
import { SponsorRow } from "@/components/SponsorRow";
import { sponsors } from "@/data/sponsors";
import { formatDate, guideBySlug, guides } from "@/lib/guides";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { today } from "@/lib/today";
import { absoluteUrl, site } from "@/site.config";

// Every guide is listed in generateStaticParams and unknown slugs are rewritten to a
// 404 in next.config.ts, so waiting on `params` here never blocks a visitor.
export const instant = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const guide = guideBySlug[(await params).slug];
  if (!guide) return {};
  return pageMeta({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
    publishedTime: guide.published,
    modifiedTime: guide.updated,
  });
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const guide = guideBySlug[(await params).slug];
  if (!guide) notFound();

  const [head, rest] = splitAfterFirstSection(guide.body);
  const index = guides.indexOf(guide);
  const next = [1, 2, 3].map((offset) => guides[(index + offset) % guides.length]).filter((g) => g.slug !== guide.slug);
  // Sponsor lines have dates, so the day is only looked up when a sponsor exists.
  const sponsorDay = sponsors.length > 0 ? await today() : null;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: site.language,
    mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
    image: absoluteUrl("/opengraph-image"),
    author: { "@type": "Organization", name: site.name, url: absoluteUrl("/about") },
    publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/"), logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
  };
  const faqLd =
    guide.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  return (
    <Narrow>
      <JsonLd
        data={[
          articleLd,
          breadcrumbLd([
            ["Guides", "/guides"],
            [guide.title, `/guides/${guide.slug}`],
          ]),
          ...(faqLd ? [faqLd] : []),
        ]}
      />
      <article>
        <header className="pt-8">
          <Breadcrumbs trail={[{ label: "Guides", href: "/guides" }, { label: guide.category }]} />
          <h1 className="mt-4 font-serif text-[2.1rem] leading-[1.1] font-semibold tracking-tight text-balance sm:text-[2.75rem]">{guide.title}</h1>
          <p className="mt-4 text-[1.1875rem] leading-relaxed text-muted">{guide.description}</p>
          <p className="label mt-5 border-y border-rule py-2.5 text-muted">
            Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> · {guide.minutes} min read ·{" "}
            <Link href="/how-it-works#guides" className="quiet-link">
              How guides are written
            </Link>
          </p>
        </header>

        {sponsorDay ? <SponsorRow day={sponsorDay} variant="guide" /> : null}
        {guide.affiliates.length > 0 ? (
          <div className="mt-6">
            <Disclosure />
          </div>
        ) : null}

        <div className="prose mt-8">
          <Markdown source={head} />
        </div>
        {rest ? (
          <>
            <AdSlot name="guide-mid" />
            <div className="prose mt-[1.15em]">
              <Markdown source={rest} />
            </div>
          </>
        ) : null}

        {guide.faq.length > 0 ? (
          <section className="prose mt-12" aria-labelledby="common-questions">
            <h2 id="common-questions">Common questions</h2>
            {guide.faq.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>
        ) : null}
      </article>

      <AdSlot name="guide-end" />

      <aside aria-label="Keep reading" className="mt-14 border-t-[3px] border-ink pt-6">
        <h2 className="label text-muted">Keep reading</h2>
        <ul className="mt-4 space-y-4">
          {next.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="quiet-link font-serif text-xl leading-snug font-semibold text-ink">
                {g.title}
              </Link>
              <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{g.summary}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.9375rem] text-muted">
          Or go back to{" "}
          <Link href="/" className="text-link">
            today&apos;s headlines
          </Link>
          , browse{" "}
          <Link href="/guides" className="text-link">
            all guides
          </Link>
          , or look a term up in the{" "}
          <Link href="/glossary" className="text-link">
            glossary
          </Link>
          . Spotted a mistake?{" "}
          <Link href="/contact" className="text-link">
            Tell us
          </Link>
          .
        </p>
      </aside>
    </Narrow>
  );
}
