import type { ReactNode } from "react";
import { affiliates, type AffiliateId } from "@/data/affiliates";
import { affiliateUrl } from "@/lib/affiliate";

/**
 * The only component that renders a commercial link. It always carries
 * rel="sponsored nofollow noopener", opens in a new tab, and is marked with
 * data-affiliate so the site checker can find every one of them.
 */
export function AffiliateLink({ id, children }: { id: AffiliateId; children?: ReactNode }) {
  const entry = affiliates[id];
  return (
    <a href={affiliateUrl(id)} target="_blank" rel="sponsored nofollow noopener" data-affiliate={id} data-merchant={entry.merchant}>
      {children ?? entry.name}
    </a>
  );
}
