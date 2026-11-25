import Link from "next/link";
import { lanes } from "@/data/lanes";
import { site } from "@/site.config";
import { FanMark } from "./FanMark";
import { NavLinks } from "./NavLinks";

const feedPaths = lanes.map((lane) => `/${lane.id}`);

export function SiteHeader() {
  return (
    <header className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 border-t-[3px] border-ink pt-4 pb-3">
          <Link href="/" className="wordmark flex items-center gap-2.5 text-ink no-underline" aria-label={`${site.name} home`}>
            <FanMark className="h-8 w-8 shrink-0 text-accent" />
            <span translate="no" className="wordmark-text font-serif text-[1.875rem] font-semibold tracking-tight">
              {site.name}
            </span>
          </Link>
          <p className="label hidden pb-1 text-muted sm:block">{site.tagline}</p>
        </div>
        {/* The side padding is on the list, not the scrolling nav: padding on a scroll
            container is not added after overflowing content, so the last link would
            end flush against the screen edge. */}
        <nav aria-label="Main" className="no-scrollbar -mx-4 overflow-x-auto border-y border-rule sm:mx-0">
          <ul className="flex w-max gap-6 px-4 whitespace-nowrap sm:gap-8 sm:px-0">
            <NavLinks items={site.nav} feedPaths={feedPaths} />
          </ul>
        </nav>
      </div>
    </header>
  );
}
