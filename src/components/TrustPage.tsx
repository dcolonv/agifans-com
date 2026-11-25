import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Narrow } from "@/components/Page";
import { formatDate } from "@/lib/guides";
import { handUpdated, type HandPath } from "@/lib/pages";
import { breadcrumbLd } from "@/lib/seo";
import { site } from "@/site.config";

type Props = {
  title: string;
  path: HandPath;
  lead?: ReactNode;
  /** More structured data for this page, next to its breadcrumb. */
  ld?: Record<string, unknown>[];
  children: ReactNode;
};

/** Layout shared by the about, policy and contact pages. */
export function TrustPage({ title, path, lead, ld = [], children }: Props) {
  // A page whose text changed after the last review of all trust pages shows its own date.
  const updated = handUpdated(path);
  const dateLabel = updated === site.lastReviewed ? "Last reviewed" : "Last updated";
  return (
    <Narrow>
      <JsonLd data={[breadcrumbLd([[title, path]]), ...ld]} />
      <article>
        <header className="pt-8">
          <Breadcrumbs trail={[{ label: title }]} />
          <h1 className="mt-4 font-serif text-[2.1rem] leading-[1.1] font-semibold tracking-tight text-balance sm:text-[2.75rem]">{title}</h1>
          {lead ? <p className="mt-4 text-[1.1875rem] leading-relaxed text-muted">{lead}</p> : null}
          <p className="label mt-5 border-y border-rule py-2.5 text-muted">
            {dateLabel} <time dateTime={updated}>{formatDate(updated)}</time>
          </p>
        </header>
        <div className="prose mt-8">{children}</div>
      </article>
    </Narrow>
  );
}
