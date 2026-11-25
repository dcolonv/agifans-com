import type { Metadata } from "next";
import { sources } from "@/data/sources";
import { HAND_PAGES, type HandPath } from "@/lib/pages";
import { absoluteUrl, site } from "@/site.config";

type PageMeta = {
  /** Without the site name; the root layout's template adds it. */
  title: string;
  description: string;
  /** Path starting with "/". */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Use the title exactly as given, without the "| AGI Fans" suffix. */
  absoluteTitle?: boolean;
  noindex?: boolean;
};

/**
 * Metadata for one page: title, description, canonical and share tags.
 * Every page goes through this so each one names its own canonical and always
 * carries the share image (a page-level `openGraph` replaces the root one).
 */
export function pageMeta({ title, description, path, type = "website", publishedTime, modifiedTime, absoluteTitle, noindex }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      locale: site.locale,
      type,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}

/** Metadata for a hand-written page, from its entry in HAND_PAGES (the list the sitemap and /llms.txt are built from). */
export function handMeta(path: HandPath): Metadata {
  const page: { title: string; description: string; absoluteTitle?: boolean } = HAND_PAGES[path];
  return pageMeta({ title: page.title, description: page.description, path, absoluteTitle: page.absoluteTitle });
}

// ── structured data ─────────────────────────────────────────────────────────
// Describe only what is visibly on the page. Headlines from other publishers are
// never marked up as this site's own articles.

const ORGANIZATION_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

/** The publisher of the site, with links to the pages that say how it works and how it is paid for. */
export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    email: site.contactEmail,
    description: `An independent website that gathers AI news headlines from ${sources.length} sources into one hourly feed and publishes plain-language guides to the ideas behind them.`,
    publishingPrinciples: absoluteUrl("/how-it-works"),
    correctionsPolicy: absoluteUrl("/how-it-works#corrections"),
    ownershipFundingInfo: absoluteUrl("/disclosure"),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** Reference to the publisher, for `author` and `publisher` on the site's own articles. */
export function publisherRef() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") },
  };
}

/** BreadcrumbList JSON-LD from [name, path] pairs; the home page is added in front. */
export function breadcrumbLd(trail: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

type CollectionExtra = {
  /** When the listing was last refreshed (ISO), for pages that show the feed. */
  dateModified?: string;
  /** What the page is about, e.g. the lab a lab page follows. */
  about?: Record<string, unknown>;
  /** The site's own pages listed on a hub page. Never other publishers' articles. */
  ownPages?: { name: string; path: string }[];
};

/** CollectionPage JSON-LD for hub and listing pages. */
export function collectionLd(name: string, description: string, path: string, extra: CollectionExtra = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, name: site.name, url: absoluteUrl("/") },
    inLanguage: site.language,
    ...(extra.dateModified ? { dateModified: extra.dateModified } : {}),
    ...(extra.about ? { about: extra.about } : {}),
    ...(extra.ownPages && extra.ownPages.length > 0
      ? {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: extra.ownPages.length,
            itemListElement: extra.ownPages.map((page, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: page.name,
              url: absoluteUrl(page.path),
            })),
          },
        }
      : {}),
  };
}

export type FaqItem = { q: string; a: string };

/** FAQPage JSON-LD. Use only for questions and answers that are visible on the page, with the same text. */
export function faqLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
