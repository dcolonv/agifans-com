import Script from "next/script";
import { site } from "@/site.config";
import { AdPush } from "./AdPush";

type SlotName = keyof typeof site.monetization.adsenseSlots;

const MIN_HEIGHT: Record<SlotName, number> = {
  "feed-mid": 120,
  "guide-mid": 280,
  "guide-end": 280,
  sidebar: 250,
};

/**
 * A display ad position. Renders nothing at all until both `adsenseClient` and
 * this position's ad unit ID are set in src/site.config.ts. When it does render,
 * the height is reserved so the page does not jump as the ad loads.
 */
export function AdSlot({ name, className = "" }: { name: SlotName; className?: string }) {
  const client = site.monetization.adsenseClient;
  const slot = site.monetization.adsenseSlots[name];
  if (!client || !slot) return null;
  return (
    <aside aria-label="Advertisement" className={`my-6 ${className}`} data-ad-position={name}>
      <p className="label mb-1 text-muted">Advertisement</p>
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: MIN_HEIGHT[name] }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <AdPush />
    </aside>
  );
}

/** Loads the ad script once, from the root layout, only when an ad ID is configured. */
export function AdScript() {
  const client = site.monetization.adsenseClient;
  if (!client) return null;
  return (
    <Script
      id="adsense"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`}
      crossOrigin="anonymous"
    />
  );
}
