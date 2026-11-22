import Link from "next/link";
import { site } from "@/site.config";

/**
 * Shown above the first commercial link on any page that has one. The wording is
 * true both before and after a programme is switched on. Amazon's own statement
 * is added only once an Amazon tag is set, because before approval it would be false.
 */
export function Disclosure() {
  return (
    <aside aria-label="Disclosure" className="rounded-md border border-rule bg-card px-4 py-3 font-sans text-sm leading-relaxed text-muted">
      <p>
        Some links on this page may be affiliate links: if you buy or sign up through them, {site.name} may earn a commission, at no extra cost
        to you. It does not change what is recommended or why.{" "}
        <Link href="/disclosure" className="text-link">
          Full disclosure
        </Link>
      </p>
      {site.monetization.amazonTag ? <p className="mt-1">As an Amazon Associate I earn from qualifying purchases.</p> : null}
    </aside>
  );
}
