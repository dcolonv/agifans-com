import { sources } from "@/data/sources";
import { buildOpml } from "@/lib/xml";
import { site } from "@/site.config";

/** Every source feed as an OPML file, ready to import into a feed reader. */
export function GET() {
  const created = new Date(`${sources[0].verified}T00:00:00Z`);
  const xml = buildOpml(`${site.name}: AI news sources`, sources, created);
  return new Response(xml, {
    headers: {
      "Content-Type": "text/x-opml; charset=utf-8",
      "Content-Disposition": 'attachment; filename="agifans-sources.opml"',
    },
  });
}
