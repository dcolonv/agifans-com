import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { FeedList, RefreshLine } from "@/components/Feed";
import { JsonLd } from "@/components/JsonLd";
import { LaneTabs } from "@/components/LaneTabs";
import { Wide } from "@/components/Page";
import { Sidebar } from "@/components/Sidebar";
import { SponsorRow } from "@/components/SponsorRow";
import { sources } from "@/data/sources";
import { getFeed } from "@/lib/feed";
import { pageMeta } from "@/lib/seo";
import { frontPage } from "@/lib/select";
import { absoluteUrl, site } from "@/site.config";

export const metadata = pageMeta({
  title: `${site.name}: AI and LLM news, every lab in one feed`,
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default async function HomePage() {
  const feed = await getFeed();
  const items = frontPage(feed.items, new Date(feed.fetchedAt));

  return (
    <Wide>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: absoluteUrl("/"),
            description: site.description,
            inLanguage: site.language,
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: absoluteUrl("/"),
            logo: absoluteUrl("/icon.svg"),
            email: site.contactEmail,
          },
        ]}
      />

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
        </div>
        <div className="lg:pt-4">
          <Sidebar items={items} />
        </div>
      </div>
    </Wide>
  );
}
