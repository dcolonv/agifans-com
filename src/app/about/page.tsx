import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { sources } from "@/data/sources";
import { handMeta, organizationLd } from "@/lib/seo";
import { absoluteUrl, site } from "@/site.config";

export const metadata = handMeta("/about");

export default function AboutPage() {
  const publisher = site.publisherName || "an independent publisher";
  return (
    <TrustPage
      title="About AGI Fans"
      path="/about"
      ld={[
        organizationLd(),
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${site.name}`,
          url: absoluteUrl("/about"),
          inLanguage: site.language,
          mainEntity: { "@id": organizationLd()["@id"] },
        },
      ]}
      lead="A front page for people who want to keep up with AI without checking twenty sites, and without being told what to think about it."
    >
      <h2>What this is</h2>
      <p>
        {site.name} gathers AI and LLM news from {sources.length} sources into one feed that refreshes every hour. It shows what the labs publish
        themselves, what the press reports, new research, independent analysis, releases of open-source tools and what developers are discussing.
        Each item is a headline, where it came from and when, and a link straight to the original. Nothing is rewritten.
      </p>
      <p>
        Around the feed are the things a headline assumes you already know: a <Link href="/labs">page for each major lab</Link>,{" "}
        <Link href="/topics">topic pages</Link>, a <Link href="/glossary">glossary</Link>, and <Link href="/guides">guides</Link> that explain the
        ideas in plain language with links to primary sources.
      </p>

      <h2>Who it is for</h2>
      <p>
        Enthusiasts, students, developers and anyone whose work is being changed by AI and who would like to follow it calmly. You do not need a
        technical background. If a headline uses a word you do not know, the glossary is one click away.
      </p>

      <h2>How it is made</h2>
      <p>
        The feed is assembled automatically from public RSS feeds and one public API. Sources are chosen by hand; what appears from them is not.
        Items are sorted by time, never by popularity or by who published them, and filed under topics and labs by simple keyword rules. The whole
        method is on the <Link href="/how-it-works">how it works</Link> page, and every source is listed with its feed address on the{" "}
        <Link href="/sources">sources page</Link>.
      </p>
      <p>
        The guides and the glossary were researched and written with AI assistance, and each specific claim was checked against the source it links
        to. They say what they are: explanations based on published material, not hands-on reviews. Each carries the date it was last updated.
      </p>

      <h2>Who is behind it</h2>
      <p>
        {site.name} is run by {publisher}. It is not affiliated with, funded by or endorsed by any AI lab, company or publication that appears on
        it. Headlines and excerpts belong to the publishers they link to.
      </p>

      <h2>How it is paid for</h2>
      <p>
        The site is built to be supported by advertising, by clearly labelled sponsorship, and by affiliate links in a small number of guides where
        a product is genuinely relevant. Which of those are active right now, if any, is stated on the <Link href="/disclosure">disclosure</Link>{" "}
        page. None of them affects which headlines appear or in what order. Details for sponsors are on the <Link href="/advertise">advertise</Link>{" "}
        page.
      </p>

      <h2>The name</h2>
      <p>
        AGI stands for artificial general intelligence, the thing the labs on this site say they are building, though they{" "}
        <Link href="/guides/what-is-agi">do not agree on what it means</Link>. “Fans” is meant in the sense of people who follow something closely,
        not people who cheer for it uncritically. The feed carries the sceptics alongside the enthusiasts on purpose.
      </p>
      <p>
        Until 2026 this address was home to a different AGI: a fan site for Sierra’s Adventure Game Interpreter. If that is what you were
        looking for, <Link href="/sierra-agi">this note</Link> says where it went.
      </p>

      <h2>Get in touch</h2>
      <p>
        Corrections, source suggestions and removal requests are welcome. See the <Link href="/contact">contact page</Link>.
      </p>
    </TrustPage>
  );
}
