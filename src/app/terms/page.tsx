import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Terms of use",
  description:
    "The terms for using AGI Fans: what the site provides, who owns the headlines it links to, how you may use its feeds, and the limits of its responsibility.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <TrustPage title="Terms of use" path="/terms" lead="Plain terms for a simple site. By using AGI Fans you agree to them.">
      <h2>What the site provides</h2>
      <p>
        {site.name} is a free website that lists headlines from other publishers with links to the originals, and publishes its own guides and
        glossary. It is provided for general information. It is offered as it is, without any promise that it will always be available, complete
        or free of errors.
      </p>

      <h2>Other people&apos;s content</h2>
      <p>
        Headlines, excerpts and the articles they link to belong to their publishers. {site.name} shows a headline, the publisher&apos;s name, the
        time and, for some sources, a short excerpt of the publisher&apos;s own summary, and sends readers to the original. It does not host or
        reproduce articles. Names and trademarks of labs, companies and publications belong to their owners and are used only to identify them.
        The site is not affiliated with or endorsed by any of them.
      </p>
      <p>
        {site.name} does not control the sites it links to and is not responsible for what they publish, for their availability or for their
        privacy practices. A link is not an endorsement.
      </p>
      <p>
        Publishers who want their feed removed or shown differently can ask through the <Link href="/contact">contact page</Link>.
      </p>

      <h2>This site&apos;s own content</h2>
      <p>
        The guides, glossary, page texts and design are the work of {site.name} and are protected by copyright. You may quote short passages with
        a link back. Please do not republish whole guides without permission.
      </p>

      <h2>Using the feeds</h2>
      <p>
        The combined RSS feed and the OPML file of sources are there to be used: subscribe to them, import them into a feed reader, share them. The
        list of sources is a set of public addresses and you are free to reuse it. Automated access is welcome at a reasonable rate; the data only
        changes about once an hour, so there is nothing to gain from asking more often.
      </p>

      <h2>Accuracy</h2>
      <p>
        The feed is assembled automatically. Items are filed under topics and labs by keyword rules that sometimes get it wrong, and a headline
        appearing here says nothing about whether the story is accurate. The guides are written with care and linked to their sources, but AI
        changes quickly and a guide can go out of date. Check the date on the page and the sources it links to before relying on a detail. How to
        report an error is on the <Link href="/how-it-works#corrections">how it works</Link> page.
      </p>

      <h2>Not professional advice</h2>
      <p>
        Nothing on {site.name} is financial, investment, legal or other professional advice. News about companies, funding or regulation is listed
        for information only. Guides that mention hardware, software, courses or books describe them from published information; decide for
        yourself whether they suit you, and check current prices and terms with the seller.
      </p>

      <h2>Commercial links</h2>
      <p>
        Some links may earn the site a commission, and sponsors may pay for a labelled space. Both are explained on the{" "}
        <Link href="/disclosure">disclosure</Link> page.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, {site.name} and its publisher are not liable for any loss or damage arising from use of the site, from
        reliance on its content, or from sites it links to. Nothing in these terms limits any liability that cannot be limited by law, or any rights
        you have as a consumer.
      </p>

      <h2>Changes</h2>
      <p>
        These terms may be updated as the site changes. The date at the top shows when they were last reviewed. Questions:{" "}
        <Link href="/contact">contact</Link>.
      </p>
    </TrustPage>
  );
}
