import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { sponsors } from "@/data/sponsors";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Disclosure: how AGI Fans makes money",
  description:
    "How AGI Fans is funded: which affiliate programmes, advertising and sponsorship are active right now, how paid links are marked, and what money cannot buy here.",
  path: "/disclosure",
});

export default function DisclosurePage() {
  const m = site.monetization;
  const programmes = [
    m.amazonTag ? "Amazon Associates" : null,
    m.courseraDeepLinkPrefix ? "Coursera's affiliate programme (through the Impact network)" : null,
    m.manningAffiliateId ? "Manning Publications' affiliate programme" : null,
    m.runpodReferralCode ? "Runpod's referral programme" : null,
  ].filter(Boolean) as string[];
  const ads = Boolean(m.adsenseClient);
  const hasSponsors = sponsors.length > 0;
  const nothingActive = programmes.length === 0 && !ads && !hasSponsors;

  return (
    <TrustPage
      title="Disclosure"
      path="/disclosure"
      lead="How this site is paid for, what is switched on today, and what money cannot buy here."
    >
      <h2>What is active today</h2>
      {nothingActive ? (
        <p>
          As of the review date above, nothing. {site.name} shows no advertising, has no sponsors, and has not joined any affiliate programme. The
          links to shops and course providers in two guides are ordinary links, and the site earns nothing when you follow them.
        </p>
      ) : (
        <ul>
          <li>
            <strong>Affiliate programmes:</strong>{" "}
            {programmes.length > 0 ? `${site.name} takes part in ${programmes.join(", ")}.` : "none joined."}
          </li>
          <li>
            <strong>Advertising:</strong> {ads ? "display ads are served by Google AdSense." : "none shown."}
          </li>
          <li>
            <strong>Sponsors:</strong> {hasSponsors ? "sponsors appear in a labelled space; each is named where it appears." : "none."}
          </li>
        </ul>
      )}
      {m.amazonTag ? <p>As an Amazon Associate I earn from qualifying purchases.</p> : null}
      <p>The rest of this page describes how each of these works on this site when it is in use. This page is updated whenever one is switched on or off.</p>

      <h2>Affiliate links</h2>
      <p>
        Two guides, <Link href="/guides/run-an-llm-locally">How to run an LLM on your own computer</Link> and{" "}
        <Link href="/guides/learn-how-llms-work">Where to learn how LLMs work</Link>, point to things you can buy or sign up for: books, courses,
        hardware and a cloud GPU service. When the site has joined the relevant programme, following one of those links and then buying or signing
        up may earn the site a commission. It costs you nothing extra.
      </p>
      <p>How they are handled:</p>
      <ul>
        <li>A notice appears above the first such link on any page that has one.</li>
        <li>
          Every such link is marked in the page code with <code>rel=&quot;sponsored nofollow&quot;</code>, whether or not a programme is active.
        </li>
        <li>Free alternatives are listed first wherever they exist.</li>
        <li>
          Nothing is included because of what it pays. The reasons for each recommendation are stated on the page, and they are based on published
          information about the product, not on testing by this site.
        </li>
        <li>No prices are quoted, because they change. Check the price with the seller.</li>
      </ul>

      <h2>Advertising</h2>
      <p>
        When display advertising is active, ads appear in marked positions between sections of a page, labelled “Advertisement”. Advertisers do not
        choose where their ads appear on this site and have no influence over the feed or the guides.
      </p>

      <h2>Sponsorship</h2>
      <p>
        A sponsor can pay for a labelled line at the top of the feed or a “Supported by” line on guides. Sponsored placements are always labelled,
        always link with <code>rel=&quot;sponsored&quot;</code>, and are never mixed into the list of headlines. The options are described on the{" "}
        <Link href="/advertise">advertise</Link> page.
      </p>

      <h2>What money cannot buy here</h2>
      <ul>
        <li>A place in the feed, or a better position in it. Headlines are listed by time, from sources chosen by hand.</li>
        <li>Inclusion as a source, or removal of a competitor.</li>
        <li>A link that is not labelled as paid.</li>
        <li>A change to what a guide says.</li>
      </ul>

      <h2>Independence from the labs</h2>
      <p>
        {site.name} is not affiliated with, funded by or endorsed by any AI lab, company or publication listed on it. If that ever changes for a
        specific sponsor, it will be stated here and wherever that sponsor appears.
      </p>

      <p>
        Questions about any of this: <Link href="/contact">contact</Link>.
      </p>
    </TrustPage>
  );
}
