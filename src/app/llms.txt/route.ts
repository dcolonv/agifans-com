import { lanes } from "@/data/lanes";
import { sources } from "@/data/sources";
import { buildLlmsTxt } from "@/lib/llms";
import { MCP_PATH } from "@/lib/mcp";
import { sitePages } from "@/lib/pages";
import { absoluteUrl, site } from "@/site.config";

/** The site summarised for language models, built from the same list of pages as the sitemap. */
export function GET() {
  const text = buildLlmsTxt(sitePages(), {
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: site.publisherName || "an independent publisher",
    sourceCount: sources.length,
    lanes: lanes.map((lane) => lane.name),
    mcp: absoluteUrl(MCP_PATH),
    abs: absoluteUrl,
  });
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
