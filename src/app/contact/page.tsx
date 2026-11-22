import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Contact",
  description: "How to reach AGI Fans: corrections, source suggestions, requests from publishers, and advertising enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const mail = `mailto:${site.contactEmail}`;
  return (
    <TrustPage title="Contact" path="/contact" lead="One address for everything. A person reads it.">
      <p>
        Email <a href={mail}>{site.contactEmail}</a>.
      </p>

      <h2>What to write about</h2>
      <ul>
        <li>
          <strong>A mistake in a guide or the glossary.</strong> Say which page and what is wrong, with a source if you have one. Confirmed errors
          are corrected and the page&apos;s date is updated.
        </li>
        <li>
          <strong>A source that should be in the feed.</strong> Send its address. It helps if it has an RSS feed and writes mostly about AI.
        </li>
        <li>
          <strong>An item filed under the wrong lab or topic.</strong> The filing is done by keyword rules, and reports help improve them.
        </li>
        <li>
          <strong>You publish one of the sources.</strong> If you would like your feed removed or shown differently, say so and it will be done.
        </li>
        <li>
          <strong>Advertising and sponsorship.</strong> The options are on the <Link href="/advertise">advertise</Link> page.
        </li>
      </ul>

      <h2>What this address cannot help with</h2>
      <p>
        {site.name} links to other people&apos;s articles and does not control them. For a correction to a news story, contact the publication
        that wrote it. For help with a product from an AI lab, contact that lab; this site is not affiliated with any of them.
      </p>

      <h2>Before you write</h2>
      <p>
        How the feed is assembled, how guides are written and how corrections are handled is set out on the{" "}
        <Link href="/how-it-works">how it works</Link> page. What the site knows about its visitors, which is very little, is in the{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </TrustPage>
  );
}
