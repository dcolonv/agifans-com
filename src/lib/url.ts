/**
 * URL helpers for feed links. Pure functions.
 */

const TRACKING_PARAMS = /^(?:utm_\w+|ref|ref_src|source|fbclid|gclid|mc_cid|mc_eid|cmpid|ftag|guccounter|share)$/i;

/** Resolve a possibly relative link against a base, returning an absolute http(s) URL or undefined. */
export function resolveUrl(link: string | undefined | null, base?: string): string | undefined {
  if (!link) return undefined;
  const raw = String(link).trim();
  if (!raw) return undefined;
  try {
    const url = base ? new URL(raw, base) : new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

/**
 * The form of a URL used to decide whether two links are the same page:
 * lower-case host without "www.", no fragment, no tracking parameters, no trailing slash.
 * Used as a comparison key only; items keep their original link.
 */
export function canonicalUrl(link: string): string {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return link.trim();
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const kept: string[] = [];
  for (const [key, value] of url.searchParams) {
    if (!TRACKING_PARAMS.test(key)) kept.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
  }
  const path = url.pathname.replace(/\/+$/, "");
  const port = url.port ? `:${url.port}` : "";
  return `https://${host}${port}${path}${kept.length ? `?${kept.join("&")}` : ""}`;
}

/** True when the link's host is one of `hosts` or a subdomain of one. An empty list allows everything. */
export function hostAllowed(link: string, hosts: string[]): boolean {
  if (hosts.length === 0) return true;
  let host: string;
  try {
    host = new URL(link).hostname.toLowerCase();
  } catch {
    return false;
  }
  return hosts.some((h) => host === h || host.endsWith(`.${h}`));
}

/** Host for display, without "www.". */
export function displayHost(link: string): string {
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return link;
  }
}
