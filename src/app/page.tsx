import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { Faq } from "@/components/Faq";
import { FeedList, RefreshLine } from "@/components/Feed";
import { JsonLd } from "@/components/JsonLd";
import { LaneTabs } from "@/components/LaneTabs";
import { Wide } from "@/components/Page";
import { Sidebar } from "@/components/Sidebar";
import { SponsorRow } from "@/components/SponsorRow";
import { sources } from "@/data/sources";
import { getFeed } from "@/lib/feed";
import { faqLd, handMeta, organizationLd, websiteLd, type FaqItem } from "@/lib/seo";
import { frontPage } from "@/lib/select";
import { site } from "@/site.config";

export const metadata = handMeta("/");

const feedCount = sources.filter((s) => s.kind === "rss").length;

/** What the site is, in the words a visitor or an answer engine would ask. Shown at the foot of the page and as FAQPage data. */
const ABOUT: FaqItem[] = [
  {
    q: `What is ${site.name}?`,
    a: `${site.name} is a text-only front page for AI news. It gathers headlines from ${sources.length} sources (the AI labs’ own blogs, the technology press, research groups, independent writers, open-source release notes, new models on Hugging Face and Hacker News) into one feed, newest first, and links every headline to the original article. There are no accounts and nothing is ranked by popularity.`,
  },
  {
    q: "How often is the feed updated?",
    a: "About once an hour. Every feed page shows when it was last refreshed and how many sources answered. The front page covers the last seven days; lane, lab and topic pages go back 30 days.",
  },
  {
    q: "Where do the headlines come from?",
    a: `From ${feedCount} public RSS and Atom feeds, and from the public APIs of Hugging Face and Hacker News. Sources are added by hand, after they have been fetched and read. What they publish then appears automatically, sorted by time.`,
  },
  {
    q: `Does ${site.name} write or summarise the news?`,
    a: "No. Headlines appear as their publishers wrote them, and article text is never copied, rewritten or summarised, with or without AI. The site’s own writing is the guides and the glossary, where each specific claim links to its source.",
  },
  {
    q: `Who runs ${site.name}?`,
    a: `${site.name} is run by ${site.publisherName || "an independent publisher"}. It is not affiliated with, funded by or endorsed by any AI lab, company or publication that appears on it.`,
  },
];

export default async function HomePage() {
  const feed = await getFeed();
  const items = frontPage(feed.items, new Date(feed.fetchedAt));

  return (
    <Wide>
      <JsonLd data={[websiteLd(), organizationLd(), faqLd(ABOUT)]} />

      <header className="pt-7 pb-5">
        <h1 className="font-serif text-[1.75rem] leading-tight font-semibold tracking-tight text-balance sm:text-[2.25rem]">
          AI news from every lab, in one feed
        </h1>
        <p className="mt-2 max-w-3xl text-[1.0625rem] leading-relaxed text-muted">
          What the labs announced, what the press reported, new research, independent analysis and open-source releases, from{" "}
          <Link href="/sources" className="text-link">
            {sources.length} sources
          </Link>
          . Headlines only, straight to the original. New here?{" "}
          <Link href="/guides/how-to-follow-ai-news" className="text-link">
            How to read this page
          </Link>
          .
        </p>
      </header>

      <LaneTabs active="all" />
      <div className="mt-4">
        <RefreshLine feed={feed} />
      </div>

      <div className="mt-2 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">
          <SponsorRow day={feed.fetchedAt.slice(0, 10)} />
          <FeedList
            feed={feed}
            items={items}
            midSlot={<AdSlot name="feed-mid" />}
            emptyText="No headlines could be loaded right now. Please try again in a few minutes."
          />
          <p className="mt-8 text-[0.9375rem] text-muted">
            That is the last seven days. For more, pick a lane above, a{" "}
            <Link href="/labs" className="text-link">
              lab
            </Link>{" "}
            or a{" "}
            <Link href="/topics" className="text-link">
              topic
            </Link>
            .
          </p>

          <div className="mt-14">
            <Faq
              id="about-this-site"
              title={`About ${site.name}`}
              items={ABOUT}
              after={
                <>
                  More on{" "}
                  <Link href="/how-it-works" className="text-link">
                    how the feed is put together
                  </Link>
                  , the{" "}
                  <Link href="/sources" className="text-link">
                    full list of sources
                  </Link>{" "}
                  and{" "}
                  <Link href="/about" className="text-link">
                    who is behind the site
                  </Link>
                  .
                </>
              }
            />
          </div>
        </div>
        <div className="lg:pt-4">
          <Sidebar items={items} />
        </div>
      </div>
    </Wide>
  );
}
