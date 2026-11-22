import { affiliates, type AffiliateId } from "@/data/affiliates";
import { site } from "@/site.config";

function withParam(url: string, key: string, value: string): string {
  const u = new URL(url);
  u.searchParams.set(key, value);
  return u.toString();
}

/**
 * The address a commercial link points to: the plain URL, plus the programme's
 * tracking part when its ID is set in src/site.config.ts.
 */
export function affiliateUrl(id: AffiliateId): string {
  const entry = affiliates[id];
  const m = site.monetization;
  switch (entry.program) {
    case "amazon":
      return m.amazonTag ? withParam(entry.url, "tag", m.amazonTag) : entry.url;
    case "coursera":
      return m.courseraDeepLinkPrefix ? `${m.courseraDeepLinkPrefix}?u=${encodeURIComponent(entry.url)}` : entry.url;
    case "manning":
      return m.manningAffiliateId ? withParam(entry.url, "a_aid", m.manningAffiliateId) : entry.url;
    case "runpod":
      return m.runpodReferralCode ? withParam(entry.url, "ref", m.runpodReferralCode) : entry.url;
  }
}

/** True when at least one affiliate programme has been switched on. */
export function anyAffiliateActive(): boolean {
  const m = site.monetization;
  return Boolean(m.amazonTag || m.courseraDeepLinkPrefix || m.manningAffiliateId || m.runpodReferralCode);
}
