import { cacheLife } from "next/cache";

/** Today's date (UTC, YYYY-MM-DD), cached for about an hour so pages that use it stay prerendered. */
export async function today(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Date().toISOString().slice(0, 10);
}
