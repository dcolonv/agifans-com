import { describe, expect, it } from "vitest";
import { aiCrawlers, robotsRules } from "@/data/crawlers";
import { buildLlmsTxt } from "@/lib/llms";
import { HAND_PAGES, sitePages } from "@/lib/pages";
import { absoluteUrl, site } from "@/site.config";

/**
 * The machine-readable files: the page list behind the sitemap and /llms.txt,
 * and the crawler rules behind /robots.txt.
 */

const pages = sitePages();
const llms = buildLlmsTxt(pages, {
  name: site.name,
  url: site.url,
  description: site.description,
  publisher: "an independent publisher",
  sourceCount: 75,
  lanes: ["Official", "Research", "Press", "Analysis", "Releases", "Community"],
  mcp: "https://agifans.com/mcp",
  abs: absoluteUrl,
});

describe("the page list", () => {
  it("lists every page once, with a name and a one-line description", () => {
    const paths = pages.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const page of pages) {
      expect(page.path.startsWith("/")).toBe(true);
      expect(page.name.length).toBeGreaterThan(2);
      expect(page.description.length).toBeGreaterThanOrEqual(50);
      expect(page.description).not.toContain("\n");
    }
  });

  it("includes every hand-written page", () => {
    const paths = new Set(pages.map((p) => p.path));
    for (const path of Object.keys(HAND_PAGES)) expect(paths.has(path)).toBe(true);
  });

  it("gives every page a unique name and description", () => {
    expect(new Set(pages.map((p) => p.name)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
  });

  it("dates pages that do not follow the feed", () => {
    for (const page of pages) {
      if (page.modified !== "feed") expect(page.modified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("does not repeat the site name in a title that the layout also suffixes", () => {
    for (const page of Object.values(HAND_PAGES) as { title: string; absoluteTitle?: boolean }[]) {
      if (!page.absoluteTitle) expect(page.title).not.toContain(site.name);
    }
  });
});

describe("llms.txt", () => {
  it("follows the llms.txt layout: one H1, a blockquote summary, then H2 link sections", () => {
    const lines = llms.split("\n");
    expect(lines[0]).toBe(`# ${site.name}`);
    expect(lines.filter((l) => l.startsWith("# ")).length).toBe(1);
    expect(lines[2].startsWith("> ")).toBe(true);
    const firstSection = lines.findIndex((l) => l.startsWith("## "));
    expect(firstSection).toBeGreaterThan(2);
    // Nothing deeper than H2, and no headings in the free text before the first section.
    expect(lines.some((l) => l.startsWith("### "))).toBe(false);
    expect(lines.slice(1, firstSection).some((l) => l.startsWith("#"))).toBe(false);
    expect(lines.filter((l) => l.startsWith("## ")).at(-1)).toBe("## Optional");
  });

  it("links every page of the sitemap exactly once, by its absolute address", () => {
    for (const page of pages) {
      const target = `](${absoluteUrl(page.path)})`;
      expect(llms.split(target).length - 1, page.path).toBe(1);
    }
  });

  it("gives the MCP server's address as text, not as a link to open", () => {
    expect(llms).toContain("`https://agifans.com/mcp`");
    expect(llms).not.toContain("](https://agifans.com/mcp)");
  });

  it("links nothing that is not a page or one of the site's own files", () => {
    const known = new Set([...pages.map((p) => absoluteUrl(p.path)), ...["/feed.xml", "/guides/feed.xml", "/sources.opml", "/sitemap.xml"].map(absoluteUrl)]);
    const linked = [...llms.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]);
    expect(linked.length).toBe(known.size);
    for (const url of linked) expect(known.has(url), url).toBe(true);
  });
});

describe("robots rules", () => {
  const closed = ["/not-found-page"];

  it("allows every crawler when training crawlers are allowed", () => {
    const rules = robotsRules({ allowAiTraining: true, closedPaths: closed });
    expect(rules[0].userAgent).toBe("*");
    for (const rule of rules) {
      expect(rule.allow).toBe("/");
      // A named group replaces the * group for that crawler, so each one repeats the closed paths.
      expect(rule.disallow).toEqual(closed);
    }
  });

  it("names each AI crawler in exactly one group", () => {
    const rules = robotsRules({ allowAiTraining: true, closedPaths: closed });
    const named = rules.flatMap((r) => (Array.isArray(r.userAgent) ? r.userAgent : [])).sort();
    expect(named).toEqual(aiCrawlers.map((c) => c.token).sort());
  });

  it("closes only the training crawlers when the switch is off", () => {
    const rules = robotsRules({ allowAiTraining: false, closedPaths: closed });
    const training = aiCrawlers.filter((c) => c.purpose === "training").map((c) => c.token);
    const blocked = rules.filter((r) => r.disallow === "/");
    expect(blocked.length).toBe(1);
    expect(blocked[0].userAgent).toEqual(training);
    for (const token of ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"]) {
      expect(training).not.toContain(token);
    }
  });

  it("ships with training crawlers allowed", () => {
    expect(site.allowAiTraining).toBe(true);
  });
});
