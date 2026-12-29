import Link from "next/link";
import { lanes } from "@/data/lanes";
import { site } from "@/site.config";
import { FanMark } from "./FanMark";

const groups: { title: string; links: { label: string; href: string }[] }[] = [
  { title: "Feed", links: [{ label: "Front page", href: "/" }, ...lanes.map((l) => ({ label: l.name, href: `/${l.id}` }))] },
  {
    title: "Learn",
    links: [
      { label: "Guides", href: "/guides" },
      { label: "Glossary", href: "/glossary" },
      { label: "Labs", href: "/labs" },
      { label: "Topics", href: "/topics" },
    ],
  },
  {
    title: "Site",
    links: [
      { label: "About", href: "/about" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Sources", href: "/sources" },
      { label: "Connect an assistant", href: "/connect" },
      { label: "Advertise", href: "/advertise" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Disclosure", href: "/disclosure" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t-[3px] border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="label text-muted">{group.title}</h2>
              <ul className="mt-3 space-y-2 text-[0.9375rem]">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="quiet-link text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {site.networkSites.length > 0 ? (
          <div className="mt-10 border-t border-rule pt-6">
            <h2 className="label text-muted">From the same publisher</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
              {site.networkSites.map((s) => (
                <li key={s.url}>
                  <a href={s.url} className="quiet-link text-ink">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-10 flex flex-col gap-4 border-t border-rule pt-6 text-sm text-muted sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="flex min-h-7 items-center gap-2 text-ink">
              <FanMark className="h-5 w-5 text-accent" />
              <span className="wordmark-text font-serif text-lg font-semibold">{site.name}</span>
            </p>
            <p>
              Headlines link to their original publishers, who own them. {site.name} is an independent site and is not
              affiliated with any AI lab or publication it lists.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end">
            <li>
              <a href="/feed.xml" className="quiet-link">
                Feed RSS
              </a>
            </li>
            <li>
              <a href="/guides/feed.xml" className="quiet-link">
                Guides RSS
              </a>
            </li>
            <li>
              <a href="/sources.opml" className="quiet-link">
                Sources OPML
              </a>
            </li>
            <li>
              <a href="/llms.txt" className="quiet-link" title="A plain-text summary of this site for AI assistants">
                llms.txt
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
