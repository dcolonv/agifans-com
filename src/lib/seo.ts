import type { Metadata } from "next";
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

/** CollectionPage JSON-LD for hub and listing pages. */
export function collectionLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    inLanguage: site.language,
  };
}
