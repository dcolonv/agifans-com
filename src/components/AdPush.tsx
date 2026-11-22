"use client";

import { useEffect } from "react";

/** Asks the ad script to fill the ad unit rendered next to it. */
export function AdPush() {
  useEffect(() => {
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // An ad blocker or a script error must never break the page.
    }
  }, []);
  return null;
}
