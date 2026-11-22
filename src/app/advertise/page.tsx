import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { sources } from "@/data/sources";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Advertise on AGI Fans",
  description:
    "Sponsor AGI Fans: a labelled sponsor line on an hourly AI news feed read by developers and AI enthusiasts, or support for the guides. Placements and rules.",
  path: "/advertise",
});

export default function AdvertisePage() {
  const mail = `mailto:${site.contactEmail}?subject=${encodeURIComponent("Sponsoring AGI Fans")}`;
  return (
    <TrustPage
      title="Advertise"
      path="/advertise"
      lead="A small number of clearly labelled sponsorships, for companies whose product is useful to people who follow AI closely."
    >
      <h2>Who reads this site</h2>
      <p>
        {site.name} is a daily habit for people who want to keep up with AI: developers and engineers building with models, students and
        researchers, and professionals whose work is being changed by it. They come for headlines from {sources.length} sources in one place and
        stay for the guides. It is a specialised audience that has chosen to pay attention to this subject.
      </p>
      <p>
        The site is new, and this page does not quote traffic figures it cannot stand behind. Current numbers from the site&apos;s analytics are
        shared on request, so you can judge for yourself.
      </p>

      <h2>What a sponsor gets</h2>
      <h3>Sponsor line on the feed</h3>
      <p>
        One line at the top of the front page, above the first headline: your name, a sentence you write, and a link. It is labelled “Sponsor” and
        is the only sponsor shown for the period you book. The front page is the most visited page on the site.
      </p>
      <h3>Supported-by line on the guides</h3>
      <p>
        The same format at the top of every guide, labelled “Supported by”. Guides are what people find through search and read to the end, which
        suits products that need a sentence of explanation.
      </p>
      <h3>Sponsored guide</h3>
      <p>
        A guide on a subject you have real expertise in, written to this site&apos;s standards and marked “Sponsored” at the top and in the guide
        list. It has to be useful to a reader who never buys anything from you; if it is not, it will not be published.
      </p>

      <h2>The rules</h2>
      <ul>
        <li>Every paid placement is labelled where it appears.</li>
        <li>
          Every paid link carries <code>rel=&quot;sponsored&quot;</code>. This site does not sell links intended to pass search ranking, link
          exchanges or unlabelled mentions.
        </li>
        <li>Sponsorship does not buy a place in the feed, a source listing, or any say in what the guides conclude.</li>
        <li>
          Sponsors relevant to the audience are preferred: developer tools, model and GPU providers, courses and books, research and data
          products. Some categories are not accepted, including gambling, financial speculation and anything that promises results it cannot show.
        </li>
        <li>One sponsor per placement per period, so yours is not competing with five others.</li>
      </ul>

      <h2>How to book</h2>
      <p>
        Write to <a href={mail}>{site.contactEmail}</a> with what you would like to promote, the placement and the dates you have in mind. You will
        get current traffic figures, availability and a price in reply.
      </p>

      <h2>Not looking to advertise?</h2>
      <p>
        If you publish about AI and think your feed belongs in the list, that is free and has nothing to do with this page. See{" "}
        <Link href="/sources">sources</Link> and <Link href="/contact">contact</Link>. How the site keeps paid and unpaid content apart is on the{" "}
        <Link href="/disclosure">disclosure</Link> page.
      </p>
    </TrustPage>
  );
}
