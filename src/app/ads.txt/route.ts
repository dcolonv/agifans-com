import { site } from "@/site.config";

/**
 * ads.txt for the ad network. Answers 404 until an AdSense ID is set in
 * src/site.config.ts, then lists the publisher line Google asks for.
 */
export function GET() {
  const client = site.monetization.adsenseClient;
  if (!client) return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const publisher = client.replace(/^ca-/, "");
  return new Response(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
