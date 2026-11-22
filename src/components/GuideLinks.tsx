import Link from "next/link";
import { guidesFor } from "@/lib/guides";

/** "Read next" style list of guides by slug. Renders nothing if none of the slugs exist. */
export function GuideLinks({ slugs, title = "Guides that explain this" }: { slugs: string[]; title?: string }) {
  const list = guidesFor(slugs);
  if (list.length === 0) return null;
  return (
    <section aria-label={title} className="rounded-md border border-rule bg-card p-4">
      <h2 className="label text-muted">{title}</h2>
      <ul className="mt-3 space-y-3">
        {list.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/guides/${guide.slug}`} className="quiet-link font-serif text-[1.0625rem] leading-snug font-medium text-ink">
              {guide.title}
            </Link>
            <p className="mt-0.5 text-sm leading-snug text-muted">{guide.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
