import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader, Wide } from "@/components/Page";
import { glossary, termId } from "@/data/glossary";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { absoluteUrl, site } from "@/site.config";

const title = "AI glossary: the terms in the headlines";
const description =
  "Short, plain definitions of the AI terms that appear in the news: AGI, LLM, token, context window, RAG, MCP, open weights, quantization, alignment and more.";

export const metadata = pageMeta({ title, description, path: "/glossary" });

export default function GlossaryPage() {
  const letters = [...new Set(glossary.map((entry) => entry.term[0].toUpperCase()))];
  const firstOfLetter = new Map<string, string>();
  for (const entry of glossary) {
    const letter = entry.term[0].toUpperCase();
    if (!firstOfLetter.has(letter)) firstOfLetter.set(letter, termId(entry.term));
  }

  return (
    <Wide>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            name: `${site.name} AI glossary`,
            description,
            url: absoluteUrl("/glossary"),
            inLanguage: site.language,
            hasDefinedTerm: glossary.map((entry) => ({
              "@type": "DefinedTerm",
              name: entry.term,
              description: entry.definition,
              url: absoluteUrl(`/glossary#${termId(entry.term)}`),
            })),
          },
          breadcrumbLd([["Glossary", "/glossary"]]),
        ]}
      />
      <PageHeader
        trail={[{ label: "Glossary" }]}
        title="Glossary"
        intro={
          <p>
            {glossary.length} terms that AI headlines use without explaining, each in two or three sentences. Where a term needs more than that, the
            entry links to the{" "}
            <Link href="/guides" className="text-link">
              guide
            </Link>{" "}
            that covers it.
          </p>
        }
      />

      <nav aria-label="Jump to a letter" className="mt-6">
        <ul className="flex flex-wrap gap-1.5">
          {letters.map((letter) => (
            <li key={letter}>
              <a
                href={`#${firstOfLetter.get(letter)}`}
                className="label inline-flex h-8 min-w-8 items-center justify-center rounded border border-rule bg-card px-2 text-ink no-underline hover:border-ink"
              >
                {letter}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <dl className="mt-8 max-w-3xl divide-y divide-rule border-y border-rule">
        {glossary.map((entry) => (
          <div key={entry.term} id={termId(entry.term)} className="scroll-mt-6 py-5">
            <dt className="font-serif text-2xl leading-tight font-semibold">
              {entry.term}
              {entry.aka ? <span className="ml-2 font-sans text-base font-normal text-muted">{entry.aka}</span> : null}
            </dt>
            <dd className="mt-2 text-[1.0625rem] leading-relaxed text-ink">
              {entry.definition}
              {entry.see ? (
                <span className="mt-2 block text-[0.9375rem]">
                  <span className="label mr-2 text-muted">More</span>
                  <Link href={entry.see.href} className="text-link">
                    {entry.see.label}
                  </Link>
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 max-w-3xl text-[0.9375rem] text-muted">
        Missing a term, or think a definition is wrong?{" "}
        <Link href="/contact" className="text-link">
          Tell us
        </Link>
        .
      </p>
    </Wide>
  );
}
