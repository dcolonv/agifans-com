import type { Metadata } from "next";
import Link from "next/link";
import { Narrow } from "@/components/Page";
import { lanes } from "@/data/lanes";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That address does not exist on AGI Fans.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Narrow className="py-16">
      <p className="label text-accent">404</p>
      <h1 className="mt-3 font-serif text-[2.25rem] leading-tight font-semibold tracking-tight">There is no page at this address</h1>
      <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
        The link may be old, or mistyped. The news is on the{" "}
        <Link href="/" className="text-link">
          front page
        </Link>
        , and these are the other ways in:
      </p>
      <ul className="mt-6 grid grid-cols-2 gap-3 text-[1.0625rem] sm:grid-cols-3">
        {lanes.map((lane) => (
          <li key={lane.id}>
            <Link href={`/${lane.id}`} className="text-link">
              {lane.name}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/labs" className="text-link">
            Labs
          </Link>
        </li>
        <li>
          <Link href="/topics" className="text-link">
            Topics
          </Link>
        </li>
        <li>
          <Link href="/guides" className="text-link">
            Guides
          </Link>
        </li>
        <li>
          <Link href="/glossary" className="text-link">
            Glossary
          </Link>
        </li>
        <li>
          <Link href="/sources" className="text-link">
            Sources
          </Link>
        </li>
      </ul>
    </Narrow>
  );
}
