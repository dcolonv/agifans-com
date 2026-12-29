/**
 * The one file that holds everything about this site that is likely to change:
 * name, address, contact, navigation and every monetization ID.
 *
 * Every absolute URL on the site (canonicals, sitemap, Open Graph, JSON-LD, feeds)
 * is built from `url`. Do not derive it from the request or from VERCEL_URL.
 *
 * The monetization values are public (they end up in page source), so they live
 * here, in the repository. Leave one empty and that stream stays switched off.
 */
export const site = {
  name: "AGI Fans",
  domain: "agifans.com",
  url: "https://agifans.com",
  tagline: "Every AI lab, one feed.",
  description:
    "AI and LLM news in one fast feed: what the labs announce, what the press reports, new research, independent analysis and open-source releases. Refreshed hourly.",
  language: "en",
  locale: "en_US",

  /** Date the trust pages (about, privacy, terms…) were last reviewed, YYYY-MM-DD. Shown on those pages and in the sitemap. */
  lastReviewed: "2026-11-22",

  /** Shown on /contact and in the footer. The mailbox has to exist. */
  contactEmail: "hello@agifans.com",

  /** Leave empty to describe the site as an independent publication. */
  publisherName: "",

  /** Sent when fetching source feeds. Generic on purpose; change it if a publisher asks to be able to identify the reader. */
  feedUserAgent: "Mozilla/5.0 (compatible; feed-reader/1.0)",

  /**
   * May crawlers that collect text for training AI models (GPTBot, ClaudeBot, Google-Extended) read the site?
   * true allows them; false adds a Disallow for them to /robots.txt. AI search crawlers and assistants fetching
   * a page for a user stay allowed either way. The list is in src/data/crawlers.ts; the trade-off is in docs/LAUNCH.md.
   */
  allowAiTraining: true,

  nav: [
    { label: "Feed", href: "/" },
    { label: "Labs", href: "/labs" },
    { label: "Topics", href: "/topics" },
    { label: "Guides", href: "/guides" },
    { label: "Glossary", href: "/glossary" },
    { label: "Sources", href: "/sources" },
  ],

  /** The button at the end of the menu bar. */
  navAction: { label: "Try with AI", href: "/connect" },

  monetization: {
    /** Amazon Associates tracking ID, e.g. "agifans-20". Adds ?tag= to Amazon links and shows Amazon's required statement. */
    amazonTag: "",
    /** Impact deep-link prefix for Coursera, everything before "?u=", e.g. "https://imp.i384100.net/c/1234567/1234567/14726". */
    courseraDeepLinkPrefix: "",
    /** Manning affiliate ID (the a_aid value from Manning's affiliate panel). */
    manningAffiliateId: "",
    /** Runpod referral code (the value after ?ref= in your referral link). */
    runpodReferralCode: "",
    /** Google AdSense publisher ID, e.g. "ca-pub-1234567890123456". Turns on ad slots and /ads.txt. */
    adsenseClient: "",
    /**
     * AdSense ad unit IDs (the data-ad-slot numbers), one per position. A position
     * with no ID renders nothing, even when adsenseClient is set.
     */
    adsenseSlots: {
      "feed-mid": "",
      "guide-mid": "",
      "guide-end": "",
      sidebar: "",
    },
    /** The hosted signup form URL from your newsletter provider (Buttondown, beehiiv, Kit). Turns on the signup block. */
    newsletterFormUrl: "",
  },

  /** Other sites from the same publisher, shown in the footer when not empty: { name, url }. */
  networkSites: [] as { name: string; url: string }[],
};

export type Site = typeof site;

/** Absolute URL for a path on this site ("/" gives the bare domain with a trailing slash). */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
