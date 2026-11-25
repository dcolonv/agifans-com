import type { ReactNode } from "react";
import type { FaqItem } from "@/lib/seo";
import { SectionTitle } from "./Page";

/**
 * A short list of questions and answers, visible on the page. Pair it with
 * faqLd() from src/lib/seo.ts, given the same items, so the structured data
 * says exactly what the page says.
 */
export function Faq({ items, title, id, after }: { items: FaqItem[]; title: string; id: string; after?: ReactNode }) {
  return (
    <section aria-labelledby={id} className="max-w-3xl">
      <SectionTitle id={id}>{title}</SectionTitle>
      <div className="mt-4 divide-y divide-rule border-y border-rule">
        {items.map((item) => (
          <div key={item.q} className="py-4">
            <h3 className="font-serif text-xl leading-snug font-semibold">{item.q}</h3>
            <p className="mt-1.5 text-[1.0625rem] leading-relaxed text-muted">{item.a}</p>
          </div>
        ))}
      </div>
      {after ? <p className="mt-4 text-[0.9375rem] text-muted">{after}</p> : null}
    </section>
  );
}
