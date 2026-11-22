import Link from "next/link";
import { TrustPage } from "@/components/TrustPage";
import { pageMeta } from "@/lib/seo";
import { anyAffiliateActive } from "@/lib/affiliate";
import { site } from "@/site.config";

export const metadata = pageMeta({
  title: "Privacy policy",
  description:
    "What AGI Fans collects about visitors: cookieless page-view statistics and standard server logs. No accounts, no tracking cookies, no sale of data.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const ads = Boolean(site.monetization.adsenseClient);
  const affiliates = anyAffiliateActive();
  const newsletter = Boolean(site.monetization.newsletterFormUrl);
  return (
    <TrustPage
      title="Privacy policy"
      path="/privacy"
      lead="The short version: there are no accounts, this site sets no cookies of its own, and it does not know who you are."
    >
      <h2>What is collected</h2>

      <h3>Page-view statistics</h3>
      <p>
        {site.name} uses Vercel Web Analytics to count visits: which pages are viewed, the referring site, and the visitor&apos;s country, browser
        and device type. It does not use cookies and does not follow visitors from one site to another. Vercel describes how it works, including
        how visitors are counted without being identified, in its{" "}
        <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener">
          privacy and compliance documentation
        </a>
        .
      </p>

      <h3>Server logs</h3>
      <p>
        The site is hosted by Vercel. Like any web host, it processes technical data for each request, such as IP address, time, the page requested
        and the browser&apos;s user-agent string, in order to deliver the page and protect the service.
      </p>

      <h3>Stored in your browser</h3>
      <p>
        To mark headlines that are new since your last visit, the site saves the time of your visit in your browser&apos;s local storage. That
        value stays on your device, is never sent to the site, and disappears if you clear your browser&apos;s site data. The filter box stores
        nothing; what you type appears in the page address so that you can share it.
      </p>

      <h3>Email</h3>
      <p>
        If you write to <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>, your message and address are used to reply and are not
        added to any list.
      </p>

      <h2>What is not collected</h2>
      <ul>
        <li>No accounts, sign-ups or passwords.</li>
        <li>No advertising or tracking cookies set by this site.</li>
        <li>No fingerprinting and no profiles of individual visitors.</li>
        <li>Nothing is sold or shared for marketing.</li>
      </ul>

      <h2>Links to other sites</h2>
      <p>
        Almost every link on {site.name} leaves the site: headlines go to their publishers, and guides link to their sources. Those sites have
        their own privacy practices, which this policy does not cover.
      </p>
      <p>
        {affiliates
          ? "Some links in guides are affiliate links. When you follow one, the merchant or its affiliate network may set a cookie to record that you arrived from this site. That happens on their site, under their policy."
          : "Some guides link to shops and course providers. At present these are ordinary links with no tracking added by this site. If affiliate programmes are joined, this page and the disclosure page will say so."}{" "}
        See the <Link href="/disclosure">disclosure</Link> page.
      </p>

      <h2>Advertising</h2>
      <p>
        {ads
          ? "This site shows advertising served by Google AdSense. Google and its partners may use cookies or similar technologies to serve and measure ads, as described in Google's explanation of how it uses information from sites that use its services. Where the law requires consent, you are asked before personalised advertising is used."
          : "This site does not show advertising at present, and no advertising scripts are loaded. If that changes, this policy will be updated first, and visitors in regions where the law requires it will be asked for consent before any advertising cookies are used."}
      </p>
      {ads ? (
        <p>
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">
            How Google uses information from sites or apps that use its services
          </a>
        </p>
      ) : null}

      {newsletter ? (
        <>
          <h2>Newsletter</h2>
          <p>
            The newsletter signup is hosted by an email service provider. If you subscribe, your address is held by that provider under its own
            privacy policy and used only to send the newsletter. Every issue has an unsubscribe link.
          </p>
        </>
      ) : null}

      <h2>Fonts and embedded content</h2>
      <p>
        Fonts are served from this site, not from a third party. Pages contain no embedded videos, social media widgets or third-party trackers.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to ask what personal data is held about you and to have it corrected or deleted.
        Because the site keeps no accounts and no visitor profiles, there is normally nothing to look up beyond any email you have sent. To ask,
        write to <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>Changes</h2>
      <p>
        If what the site collects changes, this page will be updated and the date at the top will change. Questions:{" "}
        <Link href="/contact">contact</Link>.
      </p>
    </TrustPage>
  );
}
